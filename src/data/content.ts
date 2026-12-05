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

export type JourneyCategory = "work" | "education" | "certification" | "organization";

export type JourneyItem = {
  category: JourneyCategory;
  badge?: L; 
  period: L; 
  title: L;
  place: string;
  detail: L; 
  tags?: string[];
  image?: string; 
  imageFit?: "cover" | "contain"; 
  href?: string; 
  more?: JourneyMore; 
  logo?: string;
};

export type JourneyMore = {
  summary?: L; 
  facts?: { label: L; value: L }[]; 
  sections?: { title: L; items: L[]; style?: "list" | "text" }[]; 
  tech?: string[]; 
  gallery?: string[]; 
  links?: { label: L; href: string }[];
};

export const journey: JourneyItem[] = [
  {
    category: "work",
    period: { en: "Jan 2019 – Jun 2021", id: "Jan 2019 – Jun 2021" },
    title: { en: "3D Animator & 3D Modelling", id: "3D Animator & 3D Modelling" },
    place: "Hompimpa Animation Studio",
    detail: {
      en: "I began my career as a one-year intern and then continued my career at Hompimpa Animation Studio as a 3D Animator and 3D Modeler. I was involved in creating 3D models, visual assets, layouts, and sketches to support the animation production process.",
      id: "Memulai pengalaman sebagai peserta magang selama satu tahun, kemudian melanjutkan karier di Hompimpa Animation Studio sebagai 3D Animator & 3D Modelling. Terlibat dalam pembuatan model 3D, aset visual, layout, dan sketsa untuk mendukung proses produksi animasi.",
    },
    tags: ["Blender", "Maya"],
     image: "/pengalaman/Kerja-HMP-Faril-2.jpg",
     more: {
      facts: [
        { label: { en: "Role", id: "Peran" }, value: { en: "3D Animator & 3D Modelling", id: "3D Animator & 3D Modelling" } },
        { label: { en: "Company", id: "Perusahaan" }, value: { en: "Hompimpa Animation Studio", id: "Hompimpa Animation Studio" } },
        { label: { en: "Period", id: "Periode" }, value: { en: "Jan 2019 – Jun 2021", id: "Jan 2019 – Jun 2021" } },
      ],
      sections: [
        {
          title: { en: "About the experience", id: "Tentang Pengalaman" },
          style: "text",
          items: [
            {
              en: "My journey at Hompimpa Animation Studio began through a one-year internship program. After completing the internship in 2020, I was given the opportunity to continue working at the company until 2021.",
              id: "Perjalanan saya di Hompimpa Animation Studio dimulai melalui program magang selama satu tahun. Setelah menyelesaikan masa magang pada tahun 2020, saya mendapatkan kesempatan untuk melanjutkan pekerjaan di perusahaan hingga tahun 2021.",
            },
            {
              en: "As a 3D Animator & 3D Modelling artist, I was involved in the animation production process, from creating and developing 3D models to producing visual assets. I also worked on layouts and visual sketches used as guides for animators during production.",
              id: "Selama bergabung dengan Hompimpa Animation Studio sebagai 3D Animator & 3D Modelling, saya terlibat dalam proses produksi animasi, mulai dari pembuatan dan pengembangan model 3D hingga pembuatan aset visual. Saya juga mengerjakan layout dan sketsa visual yang digunakan sebagai panduan bagi animator dalam proses produksi.",
            },
            {
              en: "I used Blender and Autodesk Maya to support the creation of models and visual assets. This experience gave me the chance to understand the animation production pipeline, develop my technical skills, and collaborate in a creative work environment.",
              id: "Dalam menjalankan pekerjaan, saya menggunakan Blender dan Autodesk Maya untuk mendukung proses pembuatan model dan aset visual. Pengalaman ini memberikan kesempatan bagi saya untuk memahami alur produksi animasi, mengembangkan kemampuan teknis, serta berkolaborasi dalam lingkungan kerja kreatif.",
            },
          ],
        },
        {
          title: { en: "Career path", id: "Perjalanan Karier" },
          items: [
            {
              en: "2019–2020: Joined the internship program and took part in animation production.",
              id: "2019–2020: Mengikuti program magang dan terlibat dalam proses produksi animasi.",
            },
            {
              en: "2020–2021: Continued working at Hompimpa Animation Studio after completing the internship.",
              id: "2020–2021: Melanjutkan pekerjaan di Hompimpa Animation Studio setelah menyelesaikan masa magang.",
            },
          ],
        },
        {
          title: { en: "Responsibilities", id: "Tanggung Jawab" },
          items: [
            {
              en: "Created and developed 3D models and visual assets for animation production.",
              id: "Membuat dan mengembangkan model 3D serta aset visual untuk kebutuhan produksi animasi.",
            },
            {
              en: "Created layouts and visual sketches as guides for animators.",
              id: "Membuat layout dan sketsa visual sebagai panduan bagi animator.",
            },
            {
              en: "Used Blender and Autodesk Maya to create models and visual assets.",
              id: "Menggunakan Blender dan Autodesk Maya dalam proses pembuatan model dan aset visual.",
            },
            {
              en: "Collaborated with the team to meet animation production needs.",
              id: "Berkolaborasi dengan tim dalam memenuhi kebutuhan produksi animasi.",
            },
          ],
        },
        {
          title: { en: "Key achievement", id: "Pencapaian" },
          style: "text",
          items: [
            {
              en: "Contributed to 3D animation production for various media, including YouTube series, television series, and commercials. Productions I worked on include Omar Hanna, Boom Buddies, and Gob & Friends.",
              id: "Berkontribusi dalam produksi animasi 3D untuk berbagai kebutuhan media, termasuk serial YouTube, serial televisi, dan iklan. Beberapa produksi yang pernah dikerjakan antara lain Omar Hanna, Boom Buddies, dan Gob & Friends.",
            },
          ],
        },
      ],
      tech: ["Blender", "Autodesk Maya"],
      gallery: ["/pengalaman/Kerja-HMP-Faril-1.jpg"],
    },
  },


  {
    category: "work",
    badge: { en: "Internship", id: "Magang" },
    period: { en: "Mar 2025 – Jul 2025", id: "Mar 2025 – Jul 2025" },
    title: { en: "Web Development & IT Support Intern", id: "Web Development & IT Support (Magang)" },
    place: "BID TIK Polda Jatim, Surabaya",
    detail: {
      en: "Developed an inventory website and a Tower and Repeater information system, while supporting IT operations through application testing, network troubleshooting, and institutional document digitization.",
      id: "Mengembangkan website inventaris dan sistem informasi Tower dan Repeater, serta mendukung operasional teknologi informasi melalui pengujian aplikasi, troubleshooting jaringan, dan digitalisasi dokumen instansi.",
    },
    tags: ["Laravel", "Bootstrap"],
     image: "/pengalaman/Kerja-BIDTIK-Faril-1.jpg",
    more: {
      facts: [
        { label: { en: "Role", id: "Peran" }, value: { en: "Web Development & IT Support Intern", id: "Web Development & IT Support (Magang)" } },
        { label: { en: "Company", id: "Instansi" }, value: { en: "BID TIK Polda Jatim, Surabaya", id: "BID TIK Polda Jatim, Surabaya" } },
        { label: { en: "Period", id: "Periode" }, value: { en: "Mar 2025 – Jul 2025", id: "Mar 2025 – Jul 2025" } },
      ],
      sections: [
        {
          title: { en: "About the experience", id: "Tentang Pengalaman" },
          style: "text",
          items: [
            {
              en: "During my internship at BID TIK Polda Jawa Timur, I was involved in web development and IT support activities. I developed an inventory website to manage warehouse stock and item data using Laravel, Blade Template, and Bootstrap. I also contributed to the development of the Tower and Repeater information system through API integration and the implementation of a tower-mapping feature to support telecommunications infrastructure monitoring across East Java.",
              id: "Selama menjalani program magang di BID TIK Polda Jawa Timur, saya terlibat dalam kegiatan pengembangan web dan dukungan operasional teknologi informasi. Saya mengembangkan website inventaris untuk mengelola data stok dan barang gudang menggunakan Laravel, Blade Template, dan Bootstrap. Selain itu, saya turut mengembangkan sistem informasi Tower dan Repeater melalui integrasi API serta pengembangan fitur pemetaan tower untuk mendukung pemantauan infrastruktur telekomunikasi di Jawa Timur.",
            },
            {
              en: "Beyond web development, I also participated in IT support activities, including application quality and security testing, LAN and router troubleshooting, and institutional document organization and digitization. This experience allowed me to apply my technical skills in a professional working environment while gaining a better understanding of how information technology supports institutional operations.",
              id: "Di luar pengembangan web, saya juga terlibat dalam kegiatan dukungan IT, seperti melakukan pengujian kualitas dan keamanan aplikasi, troubleshooting jaringan LAN dan router, serta penataan dan digitalisasi dokumen instansi. Pengalaman ini memberikan kesempatan bagi saya untuk menerapkan kemampuan teknis dalam lingkungan kerja profesional sekaligus memahami bagaimana teknologi informasi mendukung kebutuhan operasional instansi.",
            },
          ],
        },
        {
          title: { en: "Responsibilities", id: "Tanggung jawab" },
          items: [
            {
              en: "Developed an inventory website to manage stock and warehouse items using Laravel, Blade Template, and Bootstrap.",
              id: "Mengembangkan website inventaris untuk pengelolaan data stok dan barang gudang menggunakan Laravel, Blade Template, dan Bootstrap.",
            },
            {
              en: "Integrated APIs into the Tower and Repeater information system and built a tower-mapping feature to support telecommunications infrastructure monitoring in East Java.",
              id: "Mengintegrasikan API pada sistem informasi Tower dan Repeater serta mengembangkan fitur pemetaan tower untuk mendukung pemantauan infrastruktur telekomunikasi di Jawa Timur.",
            },
            {
              en: "Tested application quality and security with Lighthouse, OWASP ZAP, SSL Labs, and Mozilla Observatory.",
              id: "Melakukan pengujian kualitas dan keamanan aplikasi menggunakan Lighthouse, OWASP ZAP, SSL Labs, dan Mozilla Observatory.",
            },
            {
              en: "Supported IT operations by troubleshooting LAN and router issues and organizing and digitizing agency documents.",
              id: "Mendukung operasional teknologi informasi melalui troubleshooting jaringan LAN dan router serta penataan dan digitalisasi dokumen instansi.",
            },
          ],
        },
        {
          title: { en: "Key achievement", id: "Pencapaian" },
          items: [
            {
              en: "Developed the inventory website and the Tower and Repeater information system, supporting the digitization of inventory data management and telecommunications infrastructure monitoring at BID TIK Polda Jawa Timur. The system helps 10 staff and 2 admins manage information and supports operational efficiency.",
              id: "Berhasil mengembangkan website inventaris serta sistem informasi Tower dan Repeater untuk mendukung digitalisasi pengelolaan data inventaris dan pemantauan infrastruktur telekomunikasi di lingkungan BID TIK Polda Jawa Timur. Pengembangan sistem ini membantu 10 staf dan 2 admin untuk mengelola informasi dan mendukung efisiensi operasional instansi.",
            },
          ],
        },
      ],
      tech: ["Laravel", "Blade Template", "Bootstrap", "Lighthouse", "OWASP ZAP", "SSL Labs", "Mozilla Observatory"],
       gallery: ["/pengalaman/Kerja-BIDTIK-Faril-2.jpg"],
       links: [{ label: { en: "View certificate", id: "Lihat sertifikat" }, href: "/sertif/Sertif-Intern-BIDTIK-Faril.pdf" }],
    },
  },


  {
    category: "work",
    period: { en: "Oct 2025 – Present", id: "Okt 2025 – Sekarang" },
    title: { en: "Freelance Back-End Developer", id: "Back-End Developer Freelance" },
    place: "Freelance (Remote Project)",
    detail: {
      en: "Developed web applications for client requirements, covering back-end development, REST API integration, and system management using Laravel, TypeScript, and Python (Odoo).",
      id: "Mengerjakan pengembangan aplikasi web untuk kebutuhan klien, meliputi pengembangan Back-End, integrasi REST API, serta pengelolaan sistem menggunakan Laravel, TypeScript, dan Python (Odoo).",
    },
    tags: ["Laravel", "TypeScript", "Odoo"],
     image: "/pengalaman/Kerja-RJ-Faril-1.jpg",
    more: {
      facts: [
        { label: { en: "Role", id: "Peran" }, value: { en: "Freelance Back-End Developer", id: "Back-End Developer Freelance" } },
        { label: { en: "Period", id: "Periode" }, value: { en: "Oct 2025 – Present", id: "Okt 2025 – Sekarang" } },
        { label: { en: "Type", id: "Jenis" }, value: { en: "Remote project", id: "Proyek jarak jauh" } },
      ],
      sections: [
        {
          title: { en: "About the experience", id: "Tentang Pengalaman" },
          style: "text",
          items: [
            {
              en: "As a Freelance Back-End Developer, I have been involved in developing web-based applications to address clients' system and business process requirements. I use Laravel and TypeScript for back-end development, as well as Python on the Odoo platform. My work also includes developing and integrating REST APIs, both by utilizing existing APIs and building custom APIs based on project requirements.",
              id: "Sebagai Freelance Back-End Developer, saya terlibat dalam pengembangan aplikasi berbasis web untuk memenuhi kebutuhan sistem dan proses bisnis klien. Dalam pengerjaannya, saya menggunakan Laravel dan TypeScript untuk pengembangan Back-End, serta Python pada platform Odoo. Saya juga mengembangkan dan mengintegrasikan REST API, baik menggunakan API yang telah disediakan maupun API yang dikembangkan sesuai kebutuhan proyek.",
            },
            {
              en: "Beyond feature development, I perform API testing using Postman, debugging, and system maintenance to ensure applications function according to requirements. Some of the projects I have completed and successfully delivered for client use include a Boarding House Rental Payment System and a Motorcycle Washing Service Booking System. Through these projects, I have gained experience in translating client requirements into digital solutions that help make operational processes more practical and efficient.",
              id: "Selain pengembangan fitur, saya melakukan pengujian API menggunakan Postman, debugging, serta pemeliharaan sistem untuk memastikan aplikasi berjalan sesuai kebutuhan. Beberapa proyek yang telah saya kerjakan dan berhasil digunakan oleh klien antara lain Sistem Pembayaran Sewa Kos dan Sistem Pemesanan Cuci Motor. Melalui proyek tersebut, saya memperoleh pengalaman dalam menerjemahkan kebutuhan klien menjadi solusi digital yang dapat membantu proses operasional menjadi lebih praktis dan efisien.",
            },
          ],
        },
        {
          title: { en: "Responsibilities", id: "Tanggung jawab" },
          items: [
            {
              en: "Collaborated with a team to develop web-based applications based on client requirements and specifications.",
              id: "Berkolaborasi dengan tim dalam mengembangkan aplikasi berbasis web berdasarkan kebutuhan dan spesifikasi klien.",
            },
            {
              en: "Developed back-end functionality with Laravel and TypeScript, and built a system with Python on the Odoo platform.",
              id: "Mengembangkan fungsionalitas Back-End menggunakan Laravel dan TypeScript serta melakukan pengembangan sistem menggunakan Python pada platform Odoo.",
            },
            {
              en: "Developed and integrated REST APIs, both client-provided and custom-built to fit project needs.",
              id: "Mengembangkan dan mengintegrasikan REST API, baik menggunakan API yang disediakan klien maupun API yang dikembangkan sesuai kebutuhan proyek.",
            },
            {
              en: "Tested and validated APIs with Postman to ensure communication and data exchange work as intended.",
              id: "Melakukan pengujian dan validasi API menggunakan Postman untuk memastikan komunikasi dan pertukaran data berjalan sesuai kebutuhan sistem.",
            },
            {
              en: "Debugged, maintained, and improved back-end functionality throughout development.",
              id: "Melakukan debugging, pemeliharaan, dan perbaikan fungsionalitas Back-End selama proses pengembangan aplikasi.",
            },
          ],
        },
        {
          title: { en: "Key achievement", id: "Pencapaian" },
          items: [
            {
              en: "Completed and implemented websites that meet client needs and support business efficiency and digitization. Example projects: a boarding-house rent payment system and a motorbike-wash ordering system.",
              id: "Berhasil menyelesaikan dan mengimplementasikan website yang sesuai dengan kebutuhan klien serta mendukung efisiensi dan digitalisasi proses bisnis. Contoh proyek: Sistem Pembayaran Sewa Kos dan Sistem Pemesanan Cuci Motor.",
            },
          ],
        },
      ],
      tech: ["Laravel", "TypeScript", "Python", "Odoo", "Postman"],
       gallery: ["/pengalaman/Kerja-RJ-Faril-1.jpg"],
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
    image: "/education/Kelulusan-1.png",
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
        }
      ],
       gallery: ["/education/Kelulusan-1.png", "/education/Kelulusan-2.JPG"],  
    },
  },

  
  {
    category: "organization",
    badge: { en: "Design Team", id: "Tim Desain" },
    period: { en: "Semester 3", id: "Semester 6" }, 
    title: { en: "Design Team Member", id: "Anggota Tim Desain" },
    place: "Himatifta",
    detail: {
      en: "Created and managed Instagram mockups and designed posters for the organization's Informatics Engineering activities.",
      id: "Membuat dan mengelola mockup Instagram serta mendesain poster untuk kegiatan organisasi di bidang Teknik Informatika.",
    },
    tags: ["Design", "Poster"],
    // image: "/organisasi/himatifta-1.jpg",
    more: {
      facts: [
        { label: { en: "Role", id: "Peran" }, value: { en: "Design Team", id: "Tim Desain" } },
        { label: { en: "Organization", id: "Organisasi" }, value: { en: "Himatifta", id: "Himatifta" } },
      ],
      sections: [
        {
          title: { en: "Responsibilities", id: "Tanggung Jawab" },
          items: [
            {
              en: "Created and managed Instagram mockups for the organization's content.",
              id: "Membuat dan mengelola mockup Instagram untuk konten organisasi.",
            },
            {
              en: "Designed posters and visual materials for Informatics Engineering activities.",
              id: "Mendesain poster dan materi visual untuk kegiatan di bidang Teknik Informatika.",
            },
          ],
        },
      ],
      // tech: ["Canva"],  // isi tool yang kamu pakai
      // gallery: ["/organisasi/himatifta-2.jpg"],
    },
  },


  {
    category: "certification",
    badge: { en: "Web", id: "Web" },
    period: { en: "2025", id: "2025" }, 
    title: { en: "Web Application Development", id: "Web Application Development" },
    place: "Dbimbing",
    image: "/sertif/dibimbing.jpg",
    imageFit: "contain", 
    detail: {
      en: "One or two sentences about what the program covered.",
      id: "Satu-dua kalimat tentang apa yang dipelajari di program ini.",
    },
    tags: ["HTML", "CSS", "Web Dev"], 
    more: {
      facts: [
        { label: { en: "Issued by", id: "Penerbit" }, value: { en: "Dbimbing", id: "Dbimbing" } },
        { label: { en: "Issued", id: "Diterbitkan" }, value: { en: "Jun 2025", id: "Jun 2025" } },
      ],
      sections: [
        {
          title: { en: "About the program", id: "Tentang Program" },
          style: "text",
          items: [{ en: "...", id: "..." }],
        },
        {
          title: { en: "Skills covered", id: "Kompetensi" },
          items: [{ en: "...", id: "..." }],
        },
        {
          title: { en: "Final project", id: "Project Akhir" },
          style: "text",
          items: [{ en: "...", id: "..." }],
        },
      ],
      tech: ["..."],
       //gallery: ["/sertif/dbimbing-project-1.jpg"], 
      links: 
        [{ label: { en: "View certificate", id: "Lihat sertifikat" }, href: "/sertif/Sertif-Intern-Hompimpa-Faril.pdf" }     
        ],
    },
  },
  {
    category: "certification",
    badge: { en: "Web", id: "Web" },
    period: { en: "", id: "" }, 
    title: { en: "Data Analyst", id: "Analisis Data" },
    place: "KarirNex",
    image: "/sertif/karirnex.jpg",
    imageFit: "contain", 
    detail: {
      en: "One or two sentences about what the program covered.",
      id: "Satu-dua kalimat tentang apa yang dipelajari di program ini.",
    },
    tags: ["Excel", "Power BI", "Google Biquery"], 
    more: {
      facts: [
        { label: { en: "Issued by", id: "Penerbit" }, value: { en: "Dbimbing", id: "Dbimbing" } },
        { label: { en: "Issued", id: "Diterbitkan" }, value: { en: "Jun 2025", id: "Jun 2025" } },
      ],
      sections: [
        {
          title: { en: "About the program", id: "Tentang Program" },
          style: "text",
          items: [{ en: "...", id: "..." }],
        },
        {
          title: { en: "Skills covered", id: "Kompetensi" },
          items: [{ en: "...", id: "..." }],
        },
        {
          title: { en: "Final project", id: "Project Akhir" },
          style: "text",
          items: [{ en: "...", id: "..." }],
        },
      ],
      tech: ["..."],
       //gallery: ["/sertif/karirnex-project-1.jpg"], 
      links: 
        [{ label: { en: "View certificate", id: "Lihat sertifikat" }, href: "/sertif/Sertif-Intern-Hompimpa-Faril.pdf" }     
        ],
    },
  },
  {
    category: "certification",
    badge: { en: "Web", id: "Web" },
    period: { en: "", id: "" }, 
    title: { en: "Test English", id: "Test Inggris" },
    place: "English Score : British Council",
    image: "/sertif/toefl.jpg",
    imageFit: "contain", 
    detail: {
      en: "One or two sentences about what the program covered.",
      id: "Satu-dua kalimat tentang apa yang dipelajari di program ini.",
    },
    tags: ["English Languange"], 
    more: {
      facts: [
        { label: { en: "Issued by", id: "Penerbit" }, value: { en: "Dbimbing", id: "Dbimbing" } },
        { label: { en: "Issued", id: "Diterbitkan" }, value: { en: "Jun 2025", id: "Jun 2025" } },
      ],
      sections: [
        {
          title: { en: "About the program", id: "Tentang Program" },
          style: "text",
          items: [{ en: "...", id: "..." }],
        },
        {
          title: { en: "Skills covered", id: "Kompetensi" },
          items: [{ en: "...", id: "..." }],
        },
        {
          title: { en: "Final project", id: "Project Akhir" },
          style: "text",
          items: [{ en: "...", id: "..." }],
        },
      ],
      tech: ["..."],
       //gallery: ["/sertif/toefl-project-1.jpg"], 
      links: 
        [{ label: { en: "View certificate", id: "Lihat sertifikat" }, href: "/sertif/Sertif-Intern-Hompimpa-Faril.pdf" }     
        ],
    },
  },
  {
    category: "certification",
    badge: { en: "Web", id: "Web" },
    period: { en: "", id: "" }, 
    title: { en: "BNSP", id: "BNSP" },
    place: "LSP BNSP",
    image: "/sertif/lsp.jpg",
    imageFit: "contain", 
    detail: {
      en: "One or two sentences about what the program covered.",
      id: "Satu-dua kalimat tentang apa yang dipelajari di program ini.",
    },
    tags: ["HTML", "CSS", "Laravel", "ReactJs", "TextScript"], 
    more: {
      facts: [
        { label: { en: "Issued by", id: "Penerbit" }, value: { en: "Dbimbing", id: "Dbimbing" } },
        { label: { en: "Issued", id: "Diterbitkan" }, value: { en: "Jun 2025", id: "Jun 2025" } },
      ],
      sections: [
        {
          title: { en: "About the program", id: "Tentang Program" },
          style: "text",
          items: [{ en: "...", id: "..." }],
        },
        {
          title: { en: "Skills covered", id: "Kompetensi" },
          items: [{ en: "...", id: "..." }],
        },
        {
          title: { en: "Final project", id: "Project Akhir" },
          style: "text",
          items: [{ en: "...", id: "..." }],
        },
      ],
      tech: ["..."],
       //gallery: ["/sertif/BNSP-project-1.jpg"], 
      links: 
        [{ label: { en: "View certificate", id: "Lihat sertifikat" }, href: "/sertif/Sertif-Intern-Hompimpa-Faril.pdf" }     
        ],
    },
  },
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

export const skillGroups = skills.filter((g) => g.group.en !== "Certificates");

export const contact = {
  email: "farilrahman27@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/FarilLibrary" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/faril-rahman-50ab0724b/" },
  ],
};