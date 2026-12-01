import type { Lang } from "./dictionary";

type L = Record<Lang, string>;

export const about: { paragraphs: L[] } = {
  paragraphs: [
    {
      en: " I'm an Informatics Engineering graduate from Universitas 17 Agustus 1945 Surabaya with a huge curiosity about technology. Even though I've completed my academic journey, my learning journey in tech is far from over.",
      id: "Aku lulusan Teknik Informatika dari Universitas 17 Agustus 1945 Surabaya yang punya rasa penasaran besar terhadap dunia teknologi. Meskipun sudah menyelesaikan pendidikan, perjalanan belajarku di dunia teknologi masih terus berjalan.",
    },
    {
      en: "I'm interested in exploring various fields, from web development and mobile app development to data analytics, machine learning, cybersecurity, and artificial intelligence. I believe there's always something exciting to discover in technology, and I enjoy exploring new things to expand my knowledge and skills.",
      id: "Aku punya ketertarikan di berbagai bidang, mulai dari web development, mobile app development, data analytics, machine learning, hingga cybersecurity dan artificial intelligence. Buatku, teknologi selalu punya sesuatu yang menarik untuk dieksplorasi, dan aku senang mencoba hal-hal baru untuk memperluas pengetahuan serta kemampuanku.",
    },
    {
      en: "I enjoy building things with code, whether it's developing websites and applications, working with data, or exploring how AI can open up new possibilities. I'm also always curious to experiment with different tools, frameworks, and technologies that help me grow. For me, learning doesn't stop after graduation. There's always something new to discover, challenges to take on, and ideas waiting to be brought to life.",
      id: "Aku menikmati proses membangun sesuatu melalui kode, mulai dari mengembangkan website dan aplikasi, mengolah data, sampai mengeksplorasi bagaimana AI bisa menghadirkan berbagai kemungkinan baru. Aku juga senang bereksperimen dengan berbagai tools, framework, dan teknologi yang bisa membantuku berkembang. Bagiku, belajar bukan sesuatu yang berhenti setelah lulus. Selalu ada hal baru untuk dipelajari, tantangan untuk dihadapi, dan ide untuk diwujudkan.",
    },
    {
      en: "So, this is just the beginning! Thanks for stopping by, and feel free to explore some of the projects I've been working on. Happy exploring!",
      id: "So, this is just the beginning! Terima kasih sudah mampir, dan jangan lupa eksplorasi beberapa karya yang sudah aku buat. Happy exploring!",
    },
  ],
};

export const aboutFocus = ["Flutter", "Laravel", "React"];

/* =====================================================================
   JOURNEY (section Pengalaman): satu daftar, dikelompokkan lewat `category`
   category: "work" | "education" | "certification" | "organization"
   Tab yang kategorinya kosong otomatis tidak ditampilkan.
   ===================================================================== */
export type JourneyCategory = "work" | "education" | "certification" | "organization";

export type JourneyItem = {
  category: JourneyCategory;
  badge?: L; // label kecil di atas judul (opsional)
  period: L; // boleh string kosong kalau belum ada
  title: L;
  place: string;
  detail: L; // boleh string kosong
  tags?: string[]; // chip skill
  image?: string; // contoh: "/certs/dbimbing.png" (file di folder /public)
  imageFit?: "cover" | "contain"; // sertifikat otomatis "contain" (tampil utuh)
  href?: string; // link kredensial / demo; muncul sebagai tombol di jendela detail
  more?: JourneyMore; // isi jendela "Lihat detail"
};

// Isi jendela detail. Semua bidang opsional: yang kosong tidak ditampilkan.
export type JourneyMore = {
  summary?: L; // paragraf pembuka
  facts?: { label: L; value: L }[]; // kotak fakta: peran, periode, IPK, nomor sertifikat, ...
  sections?: { title: L; items: L[] }[]; // daftar poin: tanggung jawab, aktivitas, kompetensi, ...
  tech?: string[]; // chip teknologi (kalau kosong memakai `tags`)
  gallery?: string[]; // foto dokumentasi / screenshot, contoh: ["/journey/polda-1.jpg"]
  links?: { label: L; href: string }[]; // tombol tautan
};

export const journey: JourneyItem[] = [
  {
    category: "work",
    period: { en: "Oct 2025 – Feb 2026", id: "Okt 2025 – Feb 2026" },
    title: { en: "Freelance Web Developer", id: "Web Developer Freelance" },
    place: "Freelance",
    detail: {
      en: "Built a boarding-house rent system (rooms, electricity, water and Wi-Fi bills, payment tracking) and a motorbike-wash booking system (services, packages, time slots, admin order management), both with Laravel.",
      id: "Membangun sistem sewa kos (kamar, tagihan listrik, air, Wi-Fi, pemantauan pembayaran) dan sistem pemesanan cuci motor (layanan, paket, slot waktu, pengelolaan pesanan oleh admin), keduanya dengan Laravel.",
    },
    tags: ["Laravel"],
    more: {
      facts: [
        { label: { en: "Role", id: "Peran" }, value: { en: "Freelance Web Developer", id: "Web Developer Freelance" } },
        { label: { en: "Period", id: "Periode" }, value: { en: "Oct 2025 – Feb 2026", id: "Okt 2025 – Feb 2026" } },
      ],
      sections: [
        {
          title: { en: "Projects", id: "Proyek" },
          items: [
            {
              en: "Boarding-house rent system: rooms, electricity, water and Wi-Fi bills, and payment tracking.",
              id: "Sistem sewa kos: kamar, tagihan listrik, air, dan Wi-Fi, serta pemantauan pembayaran.",
            },
            {
              en: "Motorbike-wash booking system: services, packages, time slots, and admin order management.",
              id: "Sistem pemesanan cuci motor: layanan, paket, slot waktu, dan pengelolaan pesanan oleh admin.",
            },
          ],
        },
      ],
      // gallery: ["/journey/freelance-1.jpg"],  // foto dokumentasi / screenshot
    },
  },
  {
    category: "work",
    badge: { en: "Internship", id: "Magang" },
    period: { en: "Jan 2025 – Jun 2025", id: "Jan 2025 – Jun 2025" },
    title: { en: "Web Developer Intern", id: "Web Developer (Magang)" },
    place: "BID TIK Polda Jatim, Surabaya",
    detail: {
      en: "Developed a web-based inventory system with Laravel and React, replacing manual records for 5 staff and 1 admin, plus a tower-mapping feature to monitor telecommunication infrastructure in East Java.",
      id: "Mengembangkan sistem inventaris berbasis web dengan Laravel dan React, menggantikan pencatatan manual bagi 5 staf dan 1 admin, serta fitur pemetaan tower untuk memantau infrastruktur telekomunikasi di Jawa Timur.",
    },
    tags: ["Laravel", "React"],
    more: {
      facts: [
        { label: { en: "Role", id: "Peran" }, value: { en: "Web Developer Intern", id: "Web Developer (Magang)" } },
        { label: { en: "Company", id: "Instansi" }, value: { en: "BID TIK Polda Jatim, Surabaya", id: "BID TIK Polda Jatim, Surabaya" } },
        { label: { en: "Period", id: "Periode" }, value: { en: "Jan 2025 – Jun 2025", id: "Jan 2025 – Jun 2025" } },
      ],
      sections: [
        {
          title: { en: "Contributions", id: "Kontribusi" },
          items: [
            {
              en: "Developed a web-based inventory system with Laravel and React, replacing manual records for 5 staff and 1 admin.",
              id: "Mengembangkan sistem inventaris berbasis web dengan Laravel dan React, menggantikan pencatatan manual bagi 5 staf dan 1 admin.",
            },
            {
              en: "Built a tower-mapping feature to monitor telecommunication infrastructure in East Java.",
              id: "Membuat fitur pemetaan tower untuk memantau infrastruktur telekomunikasi di Jawa Timur.",
            },
          ],
        },
      ],
      // gallery: ["/journey/polda-1.jpg"],  // foto dokumentasi / screenshot
    },
  },
  {
    category: "education",
    badge: { en: "Bachelor's", id: "S1" },
    period: { en: "Sep 2022 – Aug 2026", id: "Sep 2022 – Agt 2026" },
    title: { en: "B.Sc. Informatics Engineering", id: "Sarjana Teknik Informatika" },
    place: "Universitas 17 Agustus 1945 Surabaya",
    detail: {
      en: "GPA 3.55/4.00. Final thesis: AngkringanKu, a financial recording app for angkringan micro-businesses (Flutter & Firebase, SAK EMKM).",
      id: "IPK 3,55/4,00. Tugas akhir: AngkringanKu, aplikasi pencatatan keuangan untuk usaha angkringan (Flutter & Firebase, SAK EMKM).",
    },
    tags: ["Flutter", "Firebase"],
    more: {
      facts: [
        { label: { en: "Program", id: "Program studi" }, value: { en: "B.Sc. Informatics Engineering", id: "Sarjana Teknik Informatika" } },
        { label: { en: "Period", id: "Periode" }, value: { en: "Sep 2022 – Aug 2026", id: "Sep 2022 – Agt 2026" } },
        { label: { en: "GPA", id: "IPK" }, value: { en: "3.55 / 4.00", id: "3,55 / 4,00" } },
      ],
      sections: [
        {
          title: { en: "Final thesis", id: "Tugas akhir" },
          items: [
            {
              en: "AngkringanKu: a financial recording app for angkringan micro-businesses (Flutter & Firebase, SAK EMKM).",
              id: "AngkringanKu: aplikasi pencatatan keuangan untuk usaha angkringan (Flutter & Firebase, SAK EMKM).",
            },
          ],
        },
        // Tambahkan kalau ada, contoh:
        // { title: { en: "Organizations", id: "Organisasi" }, items: [{ en: "...", id: "..." }] },
        // { title: { en: "Achievements", id: "Pencapaian" }, items: [{ en: "...", id: "..." }] },
      ],
      // gallery: ["/journey/wisuda.jpg"],  // foto kampus / wisuda
    },
  },

  // ----- Sertifikasi -----
  // Tahun, gambar, dan tautan belum ada. Isi kalau sudah siap. Begitu `image` atau `more`
  // terisi, tombol "Lihat detail" muncul di kartunya. Contoh lengkap:
  //   period: { en: "2025", id: "2025" },
  //   detail: { en: "One sentence about it.", id: "Satu kalimat tentangnya." },
  //   image: "/certs/dbimbing.png",   // foto sertifikat (tampil utuh)
  //   href: "https://...",            // link verifikasi (jadi tombol di jendela detail)
  //   more: {
  //     facts: [
  //       { label: { en: "Issued", id: "Diterbitkan" }, value: { en: "Jun 2025", id: "Jun 2025" } },
  //       { label: { en: "Credential ID", id: "Nomor sertifikat" }, value: { en: "ABC-123", id: "ABC-123" } },
  //     ],
  //     sections: [
  //       { title: { en: "Skills covered", id: "Kompetensi" }, items: [{ en: "...", id: "..." }] },
  //     ],
  //   },
  {
    category: "certification",
    badge: { en: "Web", id: "Web" },
    period: { en: "", id: "" },
    title: { en: "Web Application Development", id: "Web Application Development" },
    place: "Dbimbing",
    detail: { en: "", id: "" },
  },
  {
    category: "certification",
    badge: { en: "Web", id: "Web" },
    period: { en: "", id: "" },
    title: { en: "Junior Web Development", id: "Junior Web Development" },
    place: "LSP Untag Surabaya",
    detail: { en: "", id: "" },
  },
  {
    category: "certification",
    badge: { en: "Data", id: "Data" },
    period: { en: "", id: "" },
    title: { en: "Data Analyst", id: "Data Analyst" },
    place: "KarirNex",
    detail: { en: "", id: "" },
  },

  // ----- Organisasi: belum ada data (tab otomatis tersembunyi) -----
];

// Dipertahankan agar komponen lama (InfoSections) tetap berjalan.
// Diturunkan dari `journey`, jadi datanya tidak ditulis dua kali.
export const experience: { period: L; title: L; place: string; detail: L }[] = journey
  .filter((j) => j.category === "work" || j.category === "education")
  .map(({ period, title, place, detail }) => ({ period, title, place, detail }));

export const skills: { group: L; items: string[] }[] = [
  {
    group: { en: "Programming", id: "Pemrograman" },
    items: ["PHP", "JavaScript", "TypeScript", "Dart", "Python", "Java"],
  },
  {
    group: { en: "Frameworks", id: "Framework" },
    items: ["Flutter", "Laravel", "Filament", "React", "Next.js", "Tailwind CSS"],
  },
  {
    group: { en: "Backend & Data", id: "Backend & Data" },
    items: ["Firebase", "Supabase", "MySQL", "PostgreSQL", "REST API"],
  },
  {
    group: { en: "Data Analysis", id: "Analisis Data" },
    items: ["Power BI", "Excel", "Google Colab", "BigQuery"],
  },
  {
    group: { en: "Tools", id: "Tools" },
    items: ["Git", "GitHub", "Postman", "UI/UX"],
  },
  {
    group: { en: "Certificates", id: "Sertifikat" },
    items: [
      "Dbimbing: Web Application Development",
      "LSP Untag Surabaya: Junior Web Development",
      "KarirNex: Data Analyst",
    ],
  },
];

// Untuk tab Skills di Portofolio: tanpa grup Sertifikat (sudah pindah ke Pengalaman)
export const skillGroups = skills.filter((g) => g.group.en !== "Certificates");

export const contact = {
  email: "farilrahman27@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/FarilLibrary" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/faril-rahman-50ab0724b/" },
  ],
};