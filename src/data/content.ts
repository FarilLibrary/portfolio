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
    badge: { en: "Web Development", id: "Web Development" },
    period: { en: "2025", id: "2025" },
    title: {
      en: "Web Application Development",
      id: "Web Application Development"
    },
    place: "Dbimbing",
    image: "/sertif/dibimbing.jpg",
    imageFit: "contain",
    detail: {
      en: "Completed a four-day online web development program covering HTML, CSS, and JavaScript. The program concluded with a personal portfolio website project as a final requirement for certificate completion.",
      id: "Menyelesaikan program pembelajaran pengembangan web secara daring selama empat hari dengan materi HTML, CSS, dan JavaScript. Program diakhiri dengan pembuatan website portofolio pribadi sebagai persyaratan untuk memperoleh sertifikat."
    },
    tags: ["HTML", "CSS", "JavaScript"],
    more: {
      facts: [
        {
          label: { en: "Issued by", id: "Penerbit" },
          value: { en: "Dbimbing", id: "Dbimbing" }
        },
        {
          label: { en: "Issued", id: "Diterbitkan" },
          value: { en: "2025", id: "2025" }
        },
        {
          label: { en: "Duration", id: "Durasi" },
          value: { en: "4 Days", id: "4 Hari" }
        },
        {
          label: { en: "Learning Method", id: "Metode Pembelajaran" },
          value: { en: "Online", id: "Daring" }
        }
      ],
      sections: [
        {
          title: { en: "About the Program", id: "Tentang Program" },
          style: "text",
          items: [
            {
              en: "This program introduced the fundamentals of web development using HTML, CSS, and JavaScript. Conducted online over four days, the learning sessions focused on understanding webpage structure, styling, and implementing basic interactivity using JavaScript.",
              id: "Program ini memberikan pembelajaran dasar mengenai pengembangan website menggunakan HTML, CSS, dan JavaScript. Dilaksanakan secara daring selama empat hari, kegiatan pembelajaran berfokus pada pemahaman struktur halaman web, pengaturan tampilan, serta penerapan interaktivitas dasar menggunakan JavaScript."
            },
            {
              en: "At the end of the program, participants were assigned a final project to build a personal portfolio website, applying the concepts learned throughout the sessions as a requirement for completing the program and receiving the certificate.",
              id: "Pada akhir program, peserta diberikan tugas akhir berupa pembuatan website portofolio pribadi dengan menerapkan materi yang telah dipelajari selama pembelajaran. Proyek tersebut menjadi salah satu persyaratan untuk menyelesaikan program dan memperoleh sertifikat."
            }
          ]
        },
        {
          title: { en: "Skills Covered", id: "Kompetensi yang Dipelajari" },
          items: [
            {
              en: "HTML – Understanding webpage structure and semantic elements.",
              id: "HTML – Memahami struktur halaman web dan penggunaan elemen HTML."
            },
            {
              en: "CSS – Applying styles, layouts, and visual presentation to webpages.",
              id: "CSS – Menerapkan styling, layout, dan pengaturan tampilan halaman web."
            },
            {
              en: "JavaScript – Implementing basic interactivity and website functionality.",
              id: "JavaScript – Menerapkan interaktivitas dasar dan fungsionalitas website."
            },
            {
              en: "Web Development – Understanding the fundamentals of building websites.",
              id: "Web Development – Memahami dasar-dasar proses pengembangan website."
            }
          ]
        },
        {
          title: { en: "Final Project", id: "Proyek Akhir" },
          style: "text",
          items: [
            {
              en: "Developed a personal portfolio website as the final project, applying HTML, CSS, and JavaScript concepts learned during the program. The project served as the final requirement for completing the learning program and obtaining the certificate.",
              id: "Membuat website portofolio pribadi sebagai proyek akhir dengan menerapkan konsep HTML, CSS, dan JavaScript yang telah dipelajari selama program. Proyek ini menjadi persyaratan akhir untuk menyelesaikan program pembelajaran dan memperoleh sertifikat."
            }
          ]
        }
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      links: [
        {
          label: { en: "View Certificate", id: "Lihat Sertifikat" },
          href: "/sertif/dibimbing.jpg"
        }
      ]
    }
  },

  {
    category: "certification",
    badge: { en: "Data Analytics", id: "Data Analytics" },
    period: {
      en: "Sep 13, 2026 – Sep 13, 2027",
      id: "13 Sep 2026 – 13 Sep 2027"
    },
    title: {
      en: "Data Analyst",
      id: "Data Analyst"
    },
    place: "KarirNex",
    image: "/sertif/karirnex.jpg",
    imageFit: "contain",
    detail: {
      en: "Completed a four-day online data analytics program covering data collection, data entry, data processing, SQL querying, and data visualization using Microsoft Excel, Google Colab, SQL, and Power BI. The program included daily assignments and a final quiz to assess understanding of the learning materials.",
      id: "Menyelesaikan program pembelajaran data analytics selama empat hari yang mencakup pengumpulan, input, pemilihan, dan pengolahan data, penggunaan SQL, serta visualisasi data menggunakan Microsoft Excel, Google Colab, SQL, dan Power BI. Program dilengkapi tugas harian dan kuis akhir untuk mengukur pemahaman terhadap materi."
    },
    tags: ["Excel", "Google Colab", "SQL", "Power BI"],
    more: {
      facts: [
        {
          label: { en: "Issued by", id: "Penerbit" },
          value: { en: "KarirNex", id: "KarirNex" }
        },
        {
          label: { en: "Validity Period", id: "Masa Berlaku" },
          value: {
            en: "Sep 13, 2026 – Sep 13, 2027",
            id: "13 September 2026 – 13 September 2027"
          }
        },
        {
          label: { en: "Duration", id: "Durasi Pembelajaran" },
          value: { en: "4 Days", id: "4 Hari" }
        },
        {
          label: { en: "Learning Method", id: "Metode Pembelajaran" },
          value: { en: "Online", id: "Daring" }
        },
        {
          label: { en: "Assessment", id: "Penilaian" },
          value: {
            en: "4 Assignments & 1 Quiz",
            id: "4 Tugas & 1 Kuis"
          }
        }
      ],
      sections: [
        {
          title: { en: "About the Program", id: "Tentang Program" },
          style: "text",
          items: [
            {
              en: "This program introduced the fundamentals of data analytics and data entry through a four-day online learning experience. Each day focused on a different tool and its application in handling, organizing, processing, and analyzing data.",
              id: "Program ini memberikan pembelajaran dasar mengenai data analytics dan data entry melalui kegiatan pembelajaran daring selama empat hari. Setiap harinya berfokus pada penggunaan tools yang berbeda serta penerapannya dalam mengelola, menyusun, mengolah, dan menganalisis data."
            },
            {
              en: "Throughout the program, participants completed daily assignments based on the materials covered. The learning process concluded with a quiz designed to evaluate participants' understanding of the topics and tools introduced during the four-day program.",
              id: "Selama program berlangsung, peserta diberikan tugas setiap hari berdasarkan materi yang telah dipelajari. Rangkaian pembelajaran kemudian diakhiri dengan kuis untuk mengevaluasi pemahaman peserta terhadap seluruh materi dan tools yang diperkenalkan selama empat hari."
            }
          ]
        },
        {
          title: { en: "Learning Activities", id: "Rangkaian Pembelajaran" },
          items: [
            {
              en: "Day 1 – Microsoft Excel: Learned to work with spreadsheets, organize datasets, sort information, and perform basic data management tasks.",
              id: "Hari 1 – Microsoft Excel: Mempelajari penggunaan spreadsheet untuk mengelola data, menyusun dataset, melakukan pengurutan informasi, dan menjalankan pengelolaan data dasar."
            },
            {
              en: "Day 2 – Google Colab: Explored a notebook-based environment for working with data and practicing data processing activities.",
              id: "Hari 2 – Google Colab: Mengenal lingkungan kerja berbasis notebook untuk mengelola data dan mempraktikkan proses pengolahan data."
            },
            {
              en: "Day 3 – SQL: Learned the fundamentals of querying databases, retrieving information, filtering records, and organizing data using SQL queries.",
              id: "Hari 3 – SQL: Mempelajari dasar penggunaan query database, mengambil informasi, melakukan penyaringan data, dan mengelola data menggunakan perintah SQL."
            },
            {
              en: "Day 4 – Power BI: Explored data visualization and the presentation of information through reports and interactive dashboards.",
              id: "Hari 4 – Power BI: Mempelajari visualisasi data serta penyajian informasi melalui laporan dan dashboard interaktif."
            }
          ]
        },
        {
          title: { en: "Skills Covered", id: "Kompetensi yang Dipelajari" },
          items: [
            {
              en: "Data Collection & Entry – Finding, gathering, and entering relevant data.",
              id: "Data Collection & Entry – Mencari, mengumpulkan, dan memasukkan data yang relevan."
            },
            {
              en: "Data Organization – Selecting, sorting, and organizing datasets.",
              id: "Data Organization – Memilih, menyortir, dan menyusun dataset."
            },
            {
              en: "Data Processing – Practicing basic data handling and processing workflows.",
              id: "Data Processing – Mempraktikkan proses dasar pengelolaan dan pengolahan data."
            },
            {
              en: "Database Querying – Retrieving and filtering data using SQL.",
              id: "Database Querying – Mengambil dan menyaring data menggunakan SQL."
            },
            {
              en: "Data Visualization – Presenting data through visual reports and dashboards.",
              id: "Data Visualization – Menyajikan data melalui laporan visual dan dashboard."
            }
          ]
        },
        {
          title: { en: "Assignments & Assessment", id: "Tugas & Penilaian" },
          style: "text",
          items: [
            {
              en: "Completed four daily assignments, with each task corresponding to the learning materials and tools introduced throughout the program.",
              id: "Menyelesaikan empat tugas harian yang masing-masing disesuaikan dengan materi dan tools yang dipelajari selama program berlangsung."
            },
            {
              en: "Completed one final quiz as an assessment to measure understanding of the materials covered across all four learning sessions.",
              id: "Mengerjakan satu kuis akhir sebagai bentuk penilaian untuk mengukur pemahaman terhadap materi yang telah dipelajari selama empat sesi pembelajaran."
            }
          ]
        }
      ],
      tech: ["Microsoft Excel", "Google Colab", "SQL", "Power BI"],
      links: [
        {
          label: { en: "View Certificate", id: "Lihat Sertifikat" },
          href: "/sertif/karirnex.jpg"
        }
      ]
    }
  },
  
  
{
  category: "certification",
  badge: {
    en: "English Proficiency",
    id: "Kemampuan Bahasa Inggris",
  },
  period: {
    en: "Since Jun 13, 2026",
    id: "Sejak 13 Juni 2026",
  },
  title: {
    en: "English Proficiency Test",
    id: "Tes Kemampuan Bahasa Inggris",
  },
  place: "EnglishScore – British Council",
  image: "/sertif/toefl.jpg",
  detail: {
    en: "Completed an English proficiency assessment through EnglishScore by the British Council. The test was taken three times over three days, with the highest score selected for the certificate application. The assessment covered Listening, Reading, and Structure and Written Expression.",
    id: "Mengikuti tes kemampuan bahasa Inggris melalui EnglishScore dari British Council. Tes dilakukan sebanyak tiga kali selama tiga hari, dengan hasil nilai tertinggi dipilih untuk pengajuan sertifikat. Materi tes mencakup Listening, Reading, serta Structure and Written Expression.",
  },
  tags: [
    "English Proficiency",
    "Listening",
    "Reading",
    "Grammar",
  ],
  more: {
    summary: {
      en: "An English language assessment designed to evaluate listening comprehension, reading ability, and grammatical understanding through multiple test attempts.",
      id: "Tes kemampuan bahasa Inggris yang bertujuan mengevaluasi pemahaman mendengarkan, kemampuan membaca, dan pemahaman tata bahasa melalui beberapa kali percobaan.",
    },
    facts: [
      {
        label: { en: "Issued by", id: "Penerbit" },
        value: {
          en: "British Council – EnglishScore",
          id: "British Council – EnglishScore",
        },
      },
      {
        label: { en: "Valid Since", id: "Berlaku Sejak" },
        value: {
          en: "June 13, 2026",
          id: "13 Juni 2026",
        },
      },
      {
        label: {
          en: "English Proficiency Level",
          id: "Tingkat Kemampuan Bahasa Inggris",
        },
        value: {
          en: "Intermediate",
          id: "Menengah (Intermediate)",
        },
      },
      {
        label: { en: "Test Attempts", id: "Jumlah Percobaan" },
        value: {
          en: "3 Attempts over 3 Days",
          id: "3 Kali dalam 3 Hari",
        },
      },
      {
        label: { en: "Score Selection", id: "Pemilihan Nilai" },
        value: {
          en: "Highest Score Selected",
          id: "Menggunakan Nilai Tertinggi",
        },
      },
    ],
    sections: [
      {
        title: { en: "About the Assessment", id: "Tentang Tes" },
        items: [
          {
            en: "Completed an English proficiency test provided through the British Council's EnglishScore platform.",
            id: "Mengikuti tes kemampuan bahasa Inggris melalui platform EnglishScore yang disediakan oleh British Council.",
          },
          {
            en: "The assessment was completed in three separate attempts over three days.",
            id: "Tes dilaksanakan melalui tiga kali percobaan dalam tiga hari yang berbeda.",
          },
          {
            en: "The highest result from the three attempts was selected for the certificate application.",
            id: "Hasil dengan nilai tertinggi dari ketiga percobaan dipilih untuk pengajuan sertifikat.",
          },
        ],
      },
      {
        title: { en: "Assessment Components", id: "Komponen Penilaian" },
        items: [
          {
            en: "Listening – Evaluating the ability to understand spoken English.",
            id: "Listening – Mengukur kemampuan memahami percakapan atau informasi dalam bahasa Inggris.",
          },
          {
            en: "Reading – Evaluating reading comprehension and understanding of written English.",
            id: "Reading – Mengukur pemahaman terhadap teks dan informasi tertulis dalam bahasa Inggris.",
          },
          {
            en: "Structure and Written Expression – Evaluating grammatical knowledge and the correct use of English sentence structures.",
            id: "Structure and Written Expression – Mengukur pemahaman tata bahasa serta penggunaan struktur kalimat bahasa Inggris yang tepat.",
          },
        ],
      },
    ],
    tech: ["EnglishScore", "British Council"],
    links: [
      {
        label: { en: "View Certificate", id: "Lihat Sertifikat" },
        href: "/sertif/toefl.jpg",
      },
    ],
  },
},

 
{
  category: "certification",
  badge: {
    en: "Professional Certification",
    id: "Sertifikasi Profesional",
  },
  period: {
    en: "May 25, 2026 – May 25, 2029",
    id: "25 Mei 2026 – 25 Mei 2029",
  },
  title: {
    en: "Junior Web Programmer",
    id: "Junior Web Programmer",
  },
  place: "LSP UNTAG Surabaya – BNSP",
  image: "/sertif/lsp.jpg",
  detail: {
    en: "Achieved the Junior Web Programmer competency certification through a professional assessment conducted by LSP UNTAG Surabaya under the authority of BNSP. The assessment involved developing a personal portfolio using Laravel and React.js, completing written competency tests, performing live coding modifications, and answering technical questions related to web development and troubleshooting.",
    id: "Memperoleh sertifikasi kompetensi Junior Web Programmer melalui asesmen profesional yang diselenggarakan oleh LSP UNTAG Surabaya di bawah kewenangan BNSP. Proses asesmen meliputi pembuatan portofolio pribadi menggunakan Laravel dan React.js, pengerjaan tes tertulis kompetensi, praktik live coding dengan melakukan modifikasi kode, serta menjawab pertanyaan teknis seputar pengembangan web dan troubleshooting.",
  },
  tags: [
    "Laravel",
    "React.js",
    "Web Development",
    "Live Coding",
    "Troubleshooting",
  ],
  more: {
    summary: {
      en: "A professional competency certification that evaluates practical and theoretical knowledge in web programming through portfolio development, written assessments, live coding, and technical interviews.",
      id: "Sertifikasi kompetensi profesional yang mengevaluasi pengetahuan teori dan praktik dalam pemrograman web melalui pembuatan portofolio, tes tertulis, live coding, dan wawancara teknis.",
    },
    facts: [
      {
        label: { en: "Certification Authority", id: "Badan Sertifikasi" },
        value: {
          en: "Badan Nasional Sertifikasi Profesi (BNSP)",
          id: "Badan Nasional Sertifikasi Profesi (BNSP)",
        },
      },
      {
        label: { en: "Assessment Agency", id: "Lembaga Sertifikasi" },
        value: {
          en: "LSP UNTAG Surabaya",
          id: "LSP UNTAG Surabaya",
        },
      },
      {
        label: { en: "Qualification", id: "Kualifikasi" },
        value: {
          en: "Junior Web Programmer",
          id: "Junior Web Programmer",
        },
      },
      {
        label: { en: "Issued Date", id: "Tanggal Penerbitan" },
        value: {
          en: "May 25, 2026",
          id: "25 Mei 2026",
        },
      },
      {
        label: { en: "Validity Period", id: "Masa Berlaku" },
        value: {
          en: "3 Years (Until May 25, 2029)",
          id: "3 Tahun (Hingga 25 Mei 2029)",
        },
      },
    ],
    sections: [
      {
        title: { en: "Portfolio Preparation", id: "Persiapan Portofolio" },
        items: [
          {
            en: "Developed a personal web development portfolio as a prerequisite for the competency assessment.",
            id: "Membangun portofolio pribadi di bidang pengembangan web sebagai salah satu persyaratan sebelum mengikuti asesmen kompetensi.",
          },
          {
            en: "Used Laravel and React.js to demonstrate practical web development skills.",
            id: "Menggunakan Laravel dan React.js untuk menunjukkan kemampuan dalam pengembangan aplikasi web.",
          },
        ],
      },
      {
        title: { en: "Written Competency Assessment", id: "Tes Kompetensi Tertulis" },
        items: [
          {
            en: "Reviewed learning modules and reference materials before completing the assessment.",
            id: "Mempelajari beberapa modul dan materi referensi sebelum mengerjakan tes asesmen.",
          },
          {
            en: "Completed two assessment tests to evaluate knowledge and understanding of web development concepts.",
            id: "Mengerjakan dua tes asesmen untuk mengevaluasi pengetahuan dan pemahaman mengenai konsep pengembangan web.",
          },
        ],
      },
      {
        title: { en: "Live Coding Assessment", id: "Asesmen Live Coding" },
        items: [
          {
            en: "Performed live code modifications on selected parts of the previously developed portfolio.",
            id: "Melakukan perubahan kode secara langsung pada beberapa bagian portofolio yang telah dibuat sebelumnya.",
          },
          {
            en: "Demonstrated the ability to understand existing code and implement requested changes.",
            id: "Menunjukkan kemampuan memahami kode yang sudah ada dan menerapkan perubahan sesuai instruksi asesor.",
          },
        ],
      },
      {
        title: { en: "Technical Interview", id: "Wawancara Teknis" },
        items: [
          {
            en: "Answered technical questions related to web development practices and problem-solving.",
            id: "Menjawab pertanyaan teknis seputar praktik pengembangan web dan penyelesaian masalah.",
          },
          {
            en: "Explained a troubleshooting approach by first diagnosing the source of an error, reviewing file names, and examining problems or application logs before determining a solution.",
            id: "Menjelaskan pendekatan troubleshooting dengan terlebih dahulu mendiagnosis sumber kesalahan, memeriksa penamaan file, serta meninjau masalah atau log aplikasi sebelum menentukan solusi.",
          },
        ],
      },
    ],
    tech: ["Laravel", "React.js"],
    links: [
      {
        label: { en: "View Certificate", id: "Lihat Sertifikat" },
        href: "/sertif/lsp.jpg",
      },
    ],
  },
},
];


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