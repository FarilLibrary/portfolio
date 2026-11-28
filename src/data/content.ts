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

export const experience: { period: L; title: L; place: string; detail: L }[] = [
  {
    period: { en: "Oct 2025 – Feb 2026", id: "Okt 2025 – Feb 2026" },
    title: { en: "Freelance Web Developer", id: "Web Developer Freelance" },
    place: "Freelance",
    detail: {
      en: "Built a boarding-house rent system (rooms, electricity, water and Wi-Fi bills, payment tracking) and a motorbike-wash booking system (services, packages, time slots, admin order management), both with Laravel.",
      id: "Membangun sistem sewa kos (kamar, tagihan listrik, air, Wi-Fi, pemantauan pembayaran) dan sistem pemesanan cuci motor (layanan, paket, slot waktu, pengelolaan pesanan oleh admin), keduanya dengan Laravel.",
    },
  },
  {
    period: { en: "Jan 2025 – Jun 2025", id: "Jan 2025 – Jun 2025" },
    title: { en: "Web Developer Intern", id: "Web Developer (Magang)" },
    place: "BID TIK Polda Jatim, Surabaya",
    detail: {
      en: "Developed a web-based inventory system with Laravel and React, replacing manual records for 5 staff and 1 admin, plus a tower-mapping feature to monitor telecommunication infrastructure in East Java.",
      id: "Mengembangkan sistem inventaris berbasis web dengan Laravel dan React, menggantikan pencatatan manual bagi 5 staf dan 1 admin, serta fitur pemetaan tower untuk memantau infrastruktur telekomunikasi di Jawa Timur.",
    },
  },
  {
    period: { en: "Sep 2022 – Aug 2026", id: "Sep 2022 – Agt 2026" },
    title: { en: "B.Sc. Informatics Engineering", id: "Sarjana Teknik Informatika" },
    place: "Universitas 17 Agustus 1945 Surabaya",
    detail: {
      en: "GPA 3.55/4.00. Final thesis: AngkringanKu, a financial recording app for angkringan micro-businesses (Flutter & Firebase, SAK EMKM).",
      id: "IPK 3,55/4,00. Tugas akhir: AngkringanKu, aplikasi pencatatan keuangan untuk usaha angkringan (Flutter & Firebase, SAK EMKM).",
    },
  },
];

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

export const contact = {
  email: "farilrahman27@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/faril123" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/faril-rahman-50ab0724b/" },
  ],
};