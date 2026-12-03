
const TULISAN = [
  {
    slug: "postgresql-database",
    judul: "Mengenal PostgreSQL dalam Pengembangan Sistem Informasi",
    tgl: "3 Des 2026",
    tag: "Database",
    ringkas: "Pengalaman menggunakan PostgreSQL untuk mengelola database dalam pengembangan Sistem Informasi BKAT.",
    isi: [
      "PostgreSQL merupakan salah satu relational database management system yang digunakan dalam pengembangan Sistem Informasi BKAT.",
      "Melalui project ini, saya mempelajari pengelolaan database, penggunaan SQL query, struktur tabel, serta integrasi database dengan backend menggunakan Node.js dan Express.js.",
      "Pengalaman ini membantu saya memahami bagaimana database berperan dalam mendukung pengelolaan data pada sebuah sistem informasi."
    ]
  },
  {
    slug: "web-scraping",
    judul: "Pengalaman Web Scraping Data Produk Bukalapak",
    tgl: "3 Des 2026",
    tag: "Data Engineering",
    ringkas: "Mengumpulkan 74.796 data produk dari 12 kategori menggunakan Python.",
    isi: [
      "Dalam kegiatan magang di BPS Jawa Barat, saya terlibat dalam pengumpulan data produk Bukalapak menggunakan teknik web scraping.",
      "Proses pengumpulan data menggunakan Python, BeautifulSoup, dan Selenium.",
      "Dari kegiatan tersebut, berhasil dikumpulkan sebanyak 74.796 data produk dari 12 kategori yang dapat digunakan untuk kebutuhan pengolahan dan analisis data."
    ]
  },
  {
    slug: "pengembangan-sistem",
    judul: "Pengembangan Sistem Informasi Berbasis Web",
    tgl: "3 Des 2026",
    tag: "Web Development",
    ringkas: "Pembelajaran pengembangan frontend, backend, database, dan autentikasi pengguna.",
    isi: [
      "Pengembangan Sistem Informasi BKAT memberikan pengalaman dalam membangun aplikasi web yang melibatkan frontend dan backend.",
      "Teknologi yang digunakan mencakup React.js, Node.js, Express.js, dan PostgreSQL.",
      "Saya juga mempelajari autentikasi pengguna, pengaturan hak akses, pengelolaan data, serta persiapan deployment aplikasi."
    ]
  }
];


/* ========================================
   2. DOM ELEMENTS
======================================== */

const $ = (selector) => document.querySelector(selector);


/* ========================================
   3. RENDER BLOG
======================================== */

function renderBlog() {
  const daftar = $("#daftar");

  if (!daftar) return;

  daftar.innerHTML = TULISAN.map((post) => `
    <a class="card post reveal" href="#/${post.slug}">
      <span class="tag">${post.tag}</span>
      <h3>${post.judul}</h3>
      <p>${post.ringkas}</p>
      <div class="meta" style="margin-top:12px">
        ${post.tgl} · Baca selengkapnya →
      </div>
    </a>
  `).join("");

  observeElements();
}


/* ========================================
   4. BLOG ROUTING
======================================== */

function rute() {
  const match = location.hash.match(/^#\/(.+)$/);

  const post = match
    ? TULISAN.find((item) => item.slug === match[1])
    : null;

  document.body.classList.toggle("membaca", !!post);

  if (post) {
    $("#baca").innerHTML = `
      <a href="#blog" class="meta">← Kembali ke tulisan</a>

      <h1 style="margin-top:14px">
        ${post.judul}
      </h1>

      <div class="meta">
        ${post.tgl} · ${post.tag}
      </div>

      ${post.isi.map((paragraf) => `
        <p>${paragraf}</p>
      `).join("")}
    `;

    document.title = post.judul + " | Siti Jahro Maulidiyah";
    window.scrollTo(0, 0);

  } else {
    document.title = "Siti Jahro Maulidiyah | Portfolio";
  }
}


/* ========================================
   5. DARK MODE
======================================== */

function inisialisasiTema() {
  const tombolTema = $("#tema");

  if (!tombolTema) return;

  tombolTema.addEventListener("click", () => {
    const root = document.documentElement;

    const sedangGelap =
      root.dataset.tema === "gelap" ||
      (
        !root.dataset.tema &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      );

    root.dataset.tema = sedangGelap ? "terang" : "gelap";
  });
}


/* ========================================
   6. FOOTER YEAR
======================================== */

function inisialisasiTahun() {
  const tahun = $("#thn");

  if (tahun) {
    tahun.textContent = new Date().getFullYear();
  }
}


/* ========================================
   7. SCROLL REVEAL
======================================== */

let observer;

function observeElements() {
  const elements = document.querySelectorAll(".reveal:not(.on)");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => {
      element.classList.add("on");
    });

    return;
  }

  if (observer) {
    observer.disconnect();
  }

  elements.forEach((element, index) => {
    const delay = Math.min(index % 4, 3) * 100;
    element.style.setProperty("--reveal-delay", `${delay}ms`);
  });

  observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("on");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });
}


/* ========================================
   8. NAVIGATION
======================================== */

function inisialisasiNavigasi() {
  const tautan = document.querySelectorAll('nav a[href^="#"]');

  tautan.forEach((link) => {
    link.addEventListener("click", () => {
      const tujuan = link.getAttribute("href");

      if (tujuan === "#atas") {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      }
    });
  });
}


/* ========================================
   9. INITIALIZATION
======================================== */

function initPortfolio() {
  renderBlog();

  inisialisasiTema();

  inisialisasiTahun();

  inisialisasiNavigasi();

  window.addEventListener("hashchange", rute);

  rute();

  observeElements();
}

document.addEventListener("DOMContentLoaded", initPortfolio);
