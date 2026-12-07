import pypandoc

prd = r"""# Product Requirements Document (PRD)
## Personal Branding Website — Faril Rahman

> **Versi:** 1.0 (dirapikan dari Draft v0.9)  
> **Status:** Draft — pengembangan berjalan  
> **Pemilik:** Faril Rahman  
> **Pembaruan:** 7 Desember 2026

---

## Daftar Isi

1. [Ringkasan Produk](#1-ringkasan-produk)
2. [Tujuan dan Target Pengunjung](#2-tujuan-dan-target-pengunjung)
3. [Ruang Lingkup](#3-ruang-lingkup)
4. [Kebutuhan Fungsional](#4-kebutuhan-fungsional)
5. [Kebutuhan Non-Fungsional](#5-kebutuhan-non-fungsional)
6. [Struktur dan Pengelolaan Konten](#6-struktur-dan-pengelolaan-konten)
7. [Panduan Desain](#7-panduan-desain)
8. [Spesifikasi Setiap Section](#8-spesifikasi-setiap-section)
9. [Teknologi](#9-teknologi)
10. [Metrik Keberhasilan](#10-metrik-keberhasilan)
11. [Rencana Pengembangan](#11-rencana-pengembangan)
12. [Progress Pengembangan](#12-progress-pengembangan)
13. [Catatan Teknis dan Persiapan Rilis](#13-catatan-teknis-dan-persiapan-rilis)
14. [Riwayat Versi](#14-riwayat-versi)
15. [Opsi Tambahan dan Backlog](#15-opsi-tambahan-dan-backlog)

---

## 1. Ringkasan Produk

Website portofolio pribadi berbentuk **single-page scroll** yang digunakan untuk memperkenalkan diri, menampilkan pengalaman dan proyek, serta menghubungkan pengunjung ke profil profesional Faril Rahman.

Website ini berfungsi sebagai **CV digital yang terus diperbarui** untuk kebutuhan personal branding jangka panjang dan mendukung proses melamar pekerjaan.

Konten proyek dan beberapa informasi pengalaman dikelola melalui Notion agar dapat diperbarui tanpa mengubah kode website.

## 2. Tujuan dan Target Pengunjung

### 2.1 Tujuan

- Menyediakan satu tautan yang merangkum profil, pengalaman, keahlian, dan proyek.
- Menampilkan proyek beserta deskripsi, teknologi, pengujian, dan tautan demo atau GitHub.
- Memudahkan pembaruan konten melalui Notion.
- Membangun kesan profesional dengan desain minimalis dan elemen visual yang khas.

### 2.2 Target pengunjung

| Pengunjung | Informasi yang dibutuhkan |
|---|---|
| Recruiter / HRD | Keahlian, proyek, pengalaman, dan kontak |
| Dosen / pembimbing | Kemampuan teknis dan hasil karya |
| Developer / kolega | Detail proyek, tech stack, dan GitHub |

**Aksi utama yang diharapkan:** melihat proyek, membuka LinkedIn atau GitHub, mengunduh CV, dan menghubungi pemilik website.

## 3. Ruang Lingkup

### 3.1 MVP — Fase 1

Fitur yang menjadi cakupan rilis utama:

- Website satu halaman dengan section:
  - Hero
  - About Me
  - Journey (Pengalaman, Pendidikan, Sertifikasi, Organisasi)
  - Portfolio (Projects dan Skills)
  - Contact
  - Notes (opsional)
- Home menampilkan maksimal **6 proyek**.
- Jika proyek lebih dari 6, tampilkan tombol **Lihat semua** menuju `/projects`.
- Data proyek diambil dari Notion dan diurutkan berdasarkan kolom `Order`.
- Detail proyek ditampilkan melalui jendela detail (modal).
- Tab Skills menampilkan **Skill Orbit** interaktif. Saat skill dipilih, tampilkan proyek yang menggunakan skill tersebut.
- Kartu proyek ditampilkan dalam grid responsif (1 kolom di HP, hingga 3 kolom di desktop).
- Bahasa Indonesia dan Inggris (ID/EN), dengan deteksi bahasa browser.
- Konten proyek dikelola melalui Notion.
- Tautan LinkedIn, GitHub, dan email.
- Tombol unduh CV dalam format PDF.
- Tampilan responsif dengan pendekatan mobile-first.
- SEO dasar dan Open Graph untuk preview tautan.
- Animasi halus menggunakan GSAP dan Lenis, dengan dukungan `prefers-reduced-motion`.

### 3.2 Fase 2

Fitur pengembangan lanjutan, bukan syarat rilis MVP:

- Efek 3D interaktif jika tetap sesuai dengan gaya minimalis.
- Dark mode dan light mode.
- Sinkronisasi data GitHub (star, bahasa pemrograman, dan pembaruan terakhir).
- Blog dengan halaman khusus untuk setiap tulisan.
- Analytics sederhana.
- Halaman detail proyek tersendiri yang menjelaskan masalah, solusi, hasil, dan dokumentasi.

### 3.3 Di luar cakupan

- Login untuk pengunjung; website bersifat publik.
- Sinkronisasi profil LinkedIn secara otomatis.
- Admin panel khusus; pengelolaan konten menggunakan Notion.

## 4. Kebutuhan Fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F1 | Menampilkan data proyek dari Notion: judul, deskripsi, framework, database, pengujian, GitHub, dan mockup. Home menampilkan maksimal 6 proyek. | Must |
| F2 | Menyediakan halaman `/projects` untuk melihat seluruh proyek. | Must |
| F3 | Menyediakan pilihan bahasa ID/EN dan mengikuti bahasa browser pada kunjungan awal. | Must |
| F4 | Menyediakan navigasi anchor ke setiap section dengan smooth scroll. | Must |
| F5 | Menyediakan tombol unduh CV. | Must |
| F6 | Menyediakan tautan LinkedIn, GitHub, dan email. | Must |
| F7 | Memperbarui konten website secara otomatis setelah data Notion diubah melalui mekanisme revalidation berkala. | Must |
| F8 | Menyediakan kontak melalui `mailto:` tanpa formulir kontak. | Must |
| F9 | Menampilkan Notes atau tulisan dari Notion. | Should |
| F10 | Menyediakan dark mode dan light mode. | Could |
| F11 | Mengambil data GitHub secara otomatis. | Could |
| F12 | Menyediakan jendela detail proyek: deskripsi lengkap, teknologi, pengujian, galeri opsional, tombol GitHub dan demo. | Must |
| F13 | Menyediakan tab Keahlian interaktif (Skill Orbit) yang menghubungkan skill ke proyek. | Should |
| F14 | Menyediakan bukti sertifikat berupa PDF melalui tombol di jendela detail Journey. | Should |

**Keterangan prioritas:**
- **Must:** wajib tersedia pada MVP.
- **Should:** diutamakan jika waktu memungkinkan.
- **Could:** tambahan yang tidak menghambat rilis MVP.

## 5. Kebutuhan Non-Fungsional

| Aspek | Kebutuhan |
|---|---|
| Performa | Target loading di bawah 3 detik dan Lighthouse di atas 90 untuk Performance, SEO, dan Accessibility. |
| Responsif | Nyaman digunakan di HP, karena recruiter dapat mengakses melalui perangkat mobile. |
| Aksesibilitas | Kontras warna memadai, navigasi keyboard, dan mengikuti `prefers-reduced-motion`. |
| SEO | Menyediakan metadata, Open Graph, dan sitemap. |
| Keamanan | Token Notion hanya digunakan di sisi server melalui environment variable dan tidak boleh terekspos ke browser. |

## 6. Struktur dan Pengelolaan Konten

### 6.1 Database Notion: `Project`

Nama kolom harus sesuai dengan implementasi di `src/lib/notion.ts`.

| Kolom | Tipe Notion | Keterangan |
|---|---|---|
| `Name` | Title | Nama proyek |
| `Description_ID` | Text | Deskripsi singkat bahasa Indonesia untuk kartu |
| `Description_EN` | Text | Deskripsi singkat bahasa Inggris untuk kartu |
| `Detail_ID` | Text | Deskripsi lengkap bahasa Indonesia; paragraf dipisahkan dengan Enter |
| `Detail_EN` | Text | Deskripsi lengkap bahasa Inggris; paragraf dipisahkan dengan Enter |
| `Framework` | Multi-select | Framework atau teknologi yang digunakan |
| `Database` | Multi-select | Database yang digunakan |
| `Testing` | Multi-select | Pengujian yang dilakukan; ditampilkan di detail proyek |
| `Github` | URL | Tautan repositori GitHub |
| `Demo` | URL | Tautan demo proyek |
| `Image` | Text | Path gambar mockup di folder `public/`, contoh `/mockups/nama-proyek.png` |
| `Gallery` | Text | Path gambar dokumentasi, dipisahkan dengan koma atau baris baru |
| `Published` | Checkbox | Menentukan apakah proyek ditampilkan |
| `Order` | Number | Urutan proyek |

### 6.2 Database Notion lainnya

- **`Experience`:** periode, institusi/perusahaan, peran, serta deskripsi ID/EN.
- **`Notes`:** judul, ringkasan, tanggal, URL atau isi tulisan, serta konten ID/EN.

### 6.3 Konten statis

Teks statis seperti Hero dan About Me disimpan secara lokal di:

- `src/data/dictionary.ts` — terjemahan bahasa Indonesia dan Inggris (`id` dan `en`).
- `src/data/content.ts` — data konten seperti paragraf About, pengalaman, keahlian, dan kontak.

Implementasi saat ini menggunakan `dictionary.ts`, bukan file `id.json` dan `en.json`.

## 7. Panduan Desain

### 7.1 Arah visual

- Tampilan dominan putih, hitam, dan abu-abu.
- Hero dan section utama menggunakan latar gelap dengan efek aurora.
- Card berwarna putih atau abu-abu sangat muda, dengan border tipis dan shadow lembut.
- Tipografi modern, sederhana, dan mudah dibaca.
- Sudut elemen membulat secukupnya.
- Warna aksen digunakan secara terbatas.
- Tetap ringan dan nyaman di perangkat mobile.

### 7.2 Palet warna

| Peran | Penggunaan | Warna |
|---|---|---|
| Primary Background | Latar utama | `#FFFFFF` |
| Secondary Background | Latar section alternatif | `#F8F8F8` |
| Card Background | Latar kartu | `#F3F3F3` |
| Card Border | Border kartu | `#EAEAEA` |
| Primary Text | Judul dan teks utama | `#171717` |
| Secondary Text | Deskripsi dan metadata | `#777777` |
| Charcoal | Corner bracket Hero | `#2F343B` |
| Hero Base | Dasar latar gelap | `#0A1020` |
| Hero Mesh | Midnight Blue / Slate / Charcoal | `#1B2F6B` / `#3B4A63` / `#2B3442` |
| Status | Indikator keterbukaan | `green-500` |
| About Accent | Cahaya tepi card About | `rgba(125,211,252,0.95)` |
| Chip Teknologi | Warna pastel per teknologi di `lib/techColor.ts`; teknologi yang belum terdaftar abu-abu | Flutter biru, Laravel merah, Firebase kuning, Supabase hijau, dst. |

Warna brand tool jika ikon digunakan:

| Tool | Warna |
|---|---|
| Laravel | `#FF2D20` |
| Flutter | `#02A8F4` |
| VS Code | `#007ACC` |
| Postman | `#FF6C37` |
| Figma | `#F24E1E` |

### 7.3 Tipografi

| Penggunaan | Font |
|---|---|
| Hero title dan judul section | Satoshi |
| Header, body, navbar, project card | Plus Jakarta Sans |
| Deskripsi | Inter |

| Elemen | Ukuran | Weight |
|---|---:|---:|
| Hero Heading | 64–88 px (responsif) | 600–700 |
| Section Heading | 36–48 px | 600 |
| Card Title | 20–24 px | 600 |
| Body Text | 15–17 px | 400 |
| Navbar | 13–15 px | 500 |
| Metadata | 11–13 px | 400–500 |

Catatan implementasi:
- Plus Jakarta Sans dan Inter dimuat melalui `next/font/google`.
- Satoshi diunduh dari Fontshare dan dimuat melalui `next/font/local`.
- Ukuran heading menggunakan `clamp()` agar menyesuaikan layar.
- Nama di Hero menggunakan `clamp(2.25rem, 4vw, 3.9rem)` agar tetap satu baris di dalam card.

### 7.4 Prinsip animasi

- Animasi harus halus dan elegan, bukan ramai atau terlalu futuristik.
- Efek 3D tidak termasuk MVP.
- Hormati `prefers-reduced-motion`.
- Efek berat seperti parallax dan gerakan melayang dibatasi pada perangkat desktop yang mendukung mouse.
- Animasi latar dijeda ketika section tidak terlihat.

## 8. Spesifikasi Setiap Section

### 8.1 Navbar

**File:** `src/components/Navbar.tsx`

- Bentuk floating pill di tengah atas, lebar maksimum `max-w-4xl`, jarak 16 px dari tepi.
- Tampilan glossy terang dengan gradasi putih ke `#E9E9E9`, highlight putih, border tipis, dan shadow lembut.
- Logo dua warna: **Faril** tebal dan **Portfolio** abu-abu. Teks Portfolio disembunyikan di layar sangat kecil.
- Menu mengikuti section yang sedang terlihat menggunakan `IntersectionObserver`.
- Menu utama: Tentang, Pengalaman, Portofolio, Kontak.
- Toggle bahasa ID/EN berbentuk segmented control.
- Saat scroll lebih dari 24 px, tinggi navbar mengecil dari `h-14` menjadi `h-12`.
- Menu mobile terbuka di dalam pill yang sama.
- Mendukung atribut aksesibilitas seperti `aria-current`, `aria-label`, `aria-controls`, dan `aria-pressed`.

### 8.2 Hero

**File:** `src/components/Hero.tsx`

**Layout:**
- Desktop: tiga kolom — teks di kiri, kartu mockup di tengah, foto di kanan.
- Mobile: foto di atas, kemudian teks, lalu tiga kartu mockup sejajar.
- Seluruh konten berada di dalam satu card putih dengan sudut 30 px, soft shadow, corner bracket charcoal, dan glow di belakang card.

**Urutan konten:**
1. Status: “Terbuka untuk kerja & kolaborasi” / “Open to work & collaborate”.
2. Nama: “Faril Rahman”.
3. Peran: “Software Engineer”.
4. Deskripsi singkat.
5. Tombol Lihat Proyek dan Unduh CV.
6. Email serta ikon email, GitHub, dan LinkedIn.

**Kartu mockup:**
- Tiga kartu: Flutter Developer, Laravel Developer, dan Back-End & API.
- Gambar berasal dari `public/mockups/`.
- Kartu melayang perlahan di desktop dan memiliki efek hover naik serta zoom gambar.
- Placeholder abu-abu muncul jika gambar belum tersedia.

**Foto profil:**
- Gaya diatur melalui konstanta `PHOTO_STYLE`.
- `framed`: foto dalam bingkai membulat; ini gaya yang digunakan saat ini.
- `cutout`: PNG tanpa background di atas lingkaran abu-abu.

**Latar dan animasi:**
- Menggunakan `AuroraBackground` varian `a`.
- Typewriter digunakan pada headline peran, dengan kursor yang tetap berkedip setelah teks selesai.
- Tombol menggunakan hover lift dan shadow.
- Animasi Hero menunggu intro selesai pada fase yang sesuai.
- Parallax mouse pada latar Hero telah dihapus.
- Headline “Software Engineer” dipilih agar mencakup Back-End, web, mobile, API, dan data.
- Status tidak lagi menyebut pencarian magang karena profil sudah lulusan dan terbuka untuk kerja.

Teks Hero ID/EN disimpan pada bagian `hero` di `src/data/dictionary.ts`.

### 8.3 About Me

**File:** `src/components/AboutMe.tsx` dan `src/components/PhotoStack.tsx`

- Menggunakan latar `AuroraBackground` varian `b`.
- Card putih dengan sudut 32 px, garis cahaya biru yang berputar di tepi, pola titik halus, corner bracket charcoal, dan pemisah vertikal foto-teks.
- Tumpukan tiga foto berganti otomatis setiap 3,5 detik.
- Autoplay berhenti saat hover; transisi 800 ms.
- Foto mendukung klik, drag/swipe, indikator titik, dan keyboard (Tab, Enter, Spasi).
- Klik kartu depan menuju foto berikutnya; klik kartu belakang membawa kartu tersebut ke depan.
- Foto sementara menggunakan `profile.jpg` dan `profile-removebg.png`; target akhir tiga foto asli di `public/about/`, rasio 4:5, ukuran di bawah 200 KB.
- Konten terdiri dari kicker, judul, empat paragraf ID/EN, dan bagian “Currently exploring”.
- Currently exploring berisi Web Dev, AI / ML, Data, dan Cybersecurity.
- Setiap item exploring memiliki warna sesuai urutannya di `EXPLORING_COLORS`.
- Paragraf saat ini rata kiri.
- Animasi masuk berjalan sekali ketika section terlihat. Animasi berhenti ketika section tidak terlihat dan seluruh animasi dinonaktifkan pada `prefers-reduced-motion`.

Data:
- `dictionary.ts`: `about.kicker`, `headline`, `photoLabels`, `exploringLabel`, dan `exploring`.
- `content.ts`: `about.paragraphs`, `experience`, `skills`, dan `contact`.

### 8.4 Latar bersama — AuroraBackground

**File:** `src/components/AuroraBackground.tsx`

Satu komponen latar gelap yang digunakan oleh Hero, About Me, Journey, Portfolio, dan Contact agar nuansa visual konsisten.

- Dasar mesh gradient: `#0A1020`, Midnight Blue, Slate, dan Charcoal.
- Berisi dua orb besar, tiga glass bubble (layar minimal 768 px), dan 14 partikel berkedip.
- Posisi elemen dibuat deterministik agar hasil server dan browser konsisten.
- Props:
  - `variant`: `a`, `b`, atau `c` untuk variasi posisi cahaya.
  - `divider`: garis tipis gradasi di tepi atas section.
- Pembagian varian: Hero `a`, About Me `b`, Journey `a`, Portfolio `b`, Contact `c`.
- Animasi dijeda ketika section keluar dari layar dan dinonaktifkan pada `prefers-reduced-motion`.
- Animasi masuk section tetap dikelola oleh komponen masing-masing.

### 8.5 Journey

**File:** `src/components/Journey.tsx` dan `src/components/JourneyDetail.tsx`

Journey menampilkan riwayat dan perjalanan profesional dalam tab:

- Kerja & Magang
- Pendidikan
- Sertifikasi
- Organisasi

Tab yang tidak memiliki data tidak ditampilkan. Tab Organisasi saat ini berisi Himatifta.

**Perilaku kartu dan detail:**
- Kartu depan menampilkan deskripsi singkat (`detail`).
- Tombol Lihat Detail membuka jendela detail berisi informasi lebih lengkap (`more`).
- Pengalaman kerja dan pendidikan menggunakan `image` untuk kartu dan `gallery` untuk dokumentasi detail.
- Sertifikasi menggunakan logo penerbit dengan `imageFit: "contain"`.
- Bukti sertifikat berupa PDF di `public/sertif/`, diakses melalui tombol Lihat Sertifikat pada `more.links`.
- `more.sections[].style` bernilai `"list"` (default, daftar poin) atau `"text"` (paragraf). Urutan detail kerja: Tentang Pengalaman, Perjalanan Karier, Tanggung Jawab, Pencapaian, lalu Tools & Technologies.
- Field `logo` di tipe `JourneyItem` belum dipakai; logo penerbit saat ini lewat `image`.

### 8.6 Portfolio

**File:** `src/components/Portfolio.tsx`

Portfolio memiliki dua tab:

**Tab Projects**
- Menampilkan kartu proyek dari Notion.
- Maksimal enam kartu di halaman utama.
- Tombol Lihat Semua menuju `/projects` jika jumlah proyek melebihi enam.
- Setiap kartu menampilkan mockup, judul, deskripsi maksimal tiga baris, chip teknologi, dan tombol Lihat Detail.
- Detail proyek menampilkan deskripsi lengkap, teknologi, pengujian, galeri, GitHub, dan demo.
- Data cadangan tersedia di `projects.ts`.

**Tab Skills**
- Menggunakan `SkillOrbit.tsx`.
- Skill mengorbit satu titik pusat dengan animasi GSAP selama 45 detik per putaran.
- Orbit berhenti saat pointer atau fokus berada di area orbit.
- Pada `prefers-reduced-motion`, chip tidak bergerak.
- Memilih skill menampilkan proyek yang menggunakannya.
- Pencocokan skill berdasarkan `Framework`, `Database`, dan `Testing`.

**Komponen pendukung:**

| File | Fungsi |
|---|---|
| `TabbedSection.tsx` | Kerangka section bertab, animasi, navigasi keyboard, dan komponen kartu bersama |
| `Journey.tsx` | Daftar pengalaman yang dikelompokkan berdasarkan kategori |
| `JourneyDetail.tsx` | Jendela detail pengalaman |
| `Portfolio.tsx` | Tab Projects dan Skills |
| `ProjectDetail.tsx` | Jendela detail proyek; ditutup dengan Escape atau klik latar |
| `TechChip.tsx` | Chip teknologi |
| `lib/techColor.ts` | Pengaturan warna chip teknologi |
| `SkillOrbit.tsx` | Orbit skill interaktif |

### 8.7 Contact

**File:** `src/components/Contact.tsx`

- Card putih ke biru muda dengan outline gradasi dan corner bracket charcoal.
- Judul section memiliki garis penanda dan animasi kata demi kata.
- Menampilkan deskripsi singkat, status, tombol Kirim Email, dan Unduh CV.
- Alamat email dapat disalin; jika clipboard tidak tersedia, gunakan fallback `mailto:`.
- Menampilkan tautan GitHub dan LinkedIn dari `content.ts`.
- Footer menampilkan tahun, nama, dan tautan kembali ke atas.
- Tahun diisi melalui `useEffect` untuk menghindari masalah prerender Next.js 16.
- Latar menggunakan `AuroraBackground` varian `c`.

### 8.8 Loading Screen dan Intro

**File:** `src/components/Loader.tsx` dan `src/lib/intro.ts`

Urutan animasi:
1. Latar polos `#0A1020`.
2. Hitungan 0–100 selama sekitar 2,2 detik dengan garis progres tipis.
3. Angka menghilang dan tulisan “Faril Portfolio” muncul.
4. Jeda sekitar 0,7 detik.
5. Tulisan mengecil dan bergerak menuju posisi logo navbar.
6. Layar terbuka dan Hero mulai beranimasi.

Fase intro: `loading` → `fly` → `done`, dikelola melalui `useSyncExternalStore`.

- Hero dan Navbar membaca fase melalui `useIntroPhase()`.
- Navbar mulai muncul saat fase `fly`; logo ditampilkan setelah fase yang sesuai agar tidak ganda.
- Loading hanya berjalan sekali setiap halaman dimuat ulang.
- Loading dilewati ketika `prefers-reduced-motion` aktif.
- Scroll dikunci selama loading.
- Jika Lenis masih menggulir saat loading, pertimbangkan `window.scrollTo(0, 0)` pada awal fungsi `fly`.
- Navbar tidak menggunakan offset `y` saat muncul agar posisi logo tetap stabil saat pengukuran.

### 8.9 Profile Card

**File:** `src/components/ProfileCard.tsx`

Kartu ID interaktif yang digunakan pada Hero.

- Sisi depan berisi foto.
- Sisi belakang berisi nama, peran, tanggal dan bulan lahir (tanpa tahun), shio, dan MBTI.
- Drag horizontal memutar kartu pada sumbu Y dengan inersia.
- Putaran berhenti pada sisi depan atau belakang.
- Tombol Putar Kartu tersedia di kedua sisi.
- Pada HP, scroll vertikal tetap dapat dilakukan (`touch-action: pan-y`).
- Dibangun menggunakan CSS 3D dan GSAP, tanpa Three.js.
- Sisi tersembunyi dinonaktifkan menggunakan `inert`.
- Pada `prefers-reduced-motion`, putaran berlangsung instan.
- Teks kartu berada di `dictionary.ts` bagian `hero.card`.
- Efek lanyard/fisika ditunda ke Fase 2.

## 9. Teknologi

| Kebutuhan | Teknologi |
|---|---|
| Framework | Next.js (App Router) |
| Bahasa | TypeScript |
| Styling | Tailwind CSS v4 |
| Pengelolaan konten | Notion API |
| i18n | Context sendiri (`src/lib/i18n.tsx`) dan `dictionary.ts` |
| Animasi | GSAP dan ScrollTrigger |
| Smooth scroll | Lenis |
| Ikon | `react-icons` (termasuk set `fa6` untuk ikon sosial) |
| Hover sederhana | CSS Transition |
| 3D | Tidak digunakan di MVP; opsional pada Fase 2 |
| Hosting | Vercel |
| Domain awal | `.vercel.app`; domain pribadi dapat ditambahkan kemudian |

## 10. Metrik Keberhasilan

- Website online sebelum proses melamar kerja dimulai.
- Target Lighthouse di atas 90.
- Target loading di bawah 3 detik.
- Penambahan atau perubahan proyek cukup dilakukan melalui Notion tanpa deploy manual.
- Website digunakan sebagai tautan portofolio pada CV dan LinkedIn.

## 11. Rencana Pengembangan

| Tahap | Pekerjaan | Kondisi terakhir |
|---|---|---|
| 1. Setup | Inisialisasi Next.js, TypeScript, Tailwind, dan deploy awal ke Vercel | Setup sudah berjalan |
| 2. Konten | Database Notion dan integrasi API | Integrasi proyek sudah digunakan; perlu merapikan data |
| 3. UI | Navbar, Hero, About Me, Journey, Portfolio, Contact, dan responsif | Struktur section utama selesai |
| 4. i18n | Toggle ID/EN, deteksi bahasa, dan terjemahan | Toggle, deteksi, Navbar, dan Hero selesai |
| 5. Polish | Animasi, SEO, dan Lighthouse | Animasi utama selesai; SEO dan Lighthouse perlu dicek |
| 6. Launch | Domain dan publikasi melalui LinkedIn/CV | Belum selesai |
| 7. Fase 2 | 3D, sinkronisasi GitHub, dan blog | Belum dimulai |

## 12. Progress Pengembangan

| Bagian | Status | Catatan |
|---|---|---|
| Navbar | Selesai | Floating pill glossy, link aktif, toggle ID/EN, menu mobile |
| Hero | Selesai | Teks, mockup, foto, dan animasi |
| Teks Hero ID/EN | Selesai | Disimpan di `dictionary.ts` |
| About Me | Selesai sebagian | Struktur dan interaksi selesai; menunggu foto asli |
| Journey | Selesai secara struktur | Kerja, Pendidikan, Organisasi, dan Sertifikasi tersedia; data sertifikasi perlu dilengkapi |
| Portfolio | Selesai secara struktur | Kartu dan detail proyek serta Skill Orbit tersedia; perlu verifikasi visual dan data |
| Contact | Selesai | Salin email, unduh CV, tautan sosial, dan footer |
| AuroraBackground | Selesai | Digunakan di seluruh section utama |
| Education & Certifications | Dalam pengisian data | Education sudah terisi; data sertifikasi masih perlu diverifikasi |
| Loading screen | Selesai | Hitungan 0–100 dan transisi ke navbar |
| ProfileCard | Selesai | Kartu ID 3D dapat di-drag dan di-flip |

### 12.1 Struktur file penting

| File | Tanggung jawab |
|---|---|
| `src/components/Navbar.tsx` | Navigasi, logo, menu mobile, dan toggle bahasa |
| `src/components/Hero.tsx` | Section Hero |
| `src/components/AboutMe.tsx` | Section About Me |
| `src/components/PhotoStack.tsx` | Tumpukan foto interaktif |
| `src/components/AuroraBackground.tsx` | Latar aurora bersama |
| `src/components/TabbedSection.tsx` | Kerangka section bertab dan elemen kartu bersama |
| `src/components/Journey.tsx` | Section Journey |
| `src/components/JourneyDetail.tsx` | Detail pengalaman |
| `src/components/Portfolio.tsx` | Section Portfolio |
| `src/components/ProjectDetail.tsx` | Detail proyek |
| `src/components/SkillOrbit.tsx` | Orbit keahlian |
| `src/components/Contact.tsx` | Section Contact |
| `src/components/Loader.tsx` | Loading screen |
| `src/components/ProfileCard.tsx` | Kartu profil 3D |
| `src/lib/intro.ts` | Status dan fase intro |
| `src/lib/i18n.tsx` | Pengelolaan bahasa |
| `src/lib/notion.ts` | Integrasi Notion |
| `src/data/dictionary.ts` | Teks terjemahan ID/EN |
| `src/data/content.ts` | Konten profil, pengalaman, skill, dan kontak |
| `src/app/page.tsx` | Penyusunan halaman utama |
| `src/app/layout.tsx` | Layout dan metadata website |
| `public/` | CV, foto profil, mockup, galeri, dan sertifikat |

## 13. Catatan Teknis dan Persiapan Rilis

### 13.1 Keamanan dan konfigurasi

- [ ] Pastikan `cv.pdf` yang berada di folder `public/` tidak memuat nomor HP atau informasi pribadi yang tidak ingin dipublikasikan.
- [ ] Periksa riwayat Git karena file CV lama mungkin masih tersimpan di repository.
- [ ] Isi environment variable `NOTION_TOKEN` dan `NOTION_PROJECTS_DS_ID` di Vercel.
- [ ] Buat ulang token Notion jika token sebelumnya pernah terbagikan.
- [ ] Pastikan token Notion hanya digunakan di server.

### 13.2 Konten dan aset

- [ ] Kompres `profile.jpg` dan gambar di `mockups/` hingga sekitar di bawah 300 KB per file.
- [ ] Siapkan tiga foto About dengan rasio 4:5 dan ukuran di bawah 200 KB.
- [ ] Crop foto profil untuk menghilangkan watermark/stempel kecil.
- [ ] Perbaiki data Notion: mockup DODIGI saat ini memakai kategori Back-End & API yang tidak tepat.
- [ ] Perbaiki salah ketik `TyperScript` menjadi `TypeScript`.
- [ ] Lengkapi `Detail_ID`, `Detail_EN`, `Gallery`, dan `Demo`.
- [ ] Tambahkan baris Back-End & API jika memang masih diperlukan sebagai proyek terpisah.
- [ ] Hapus data dummy proyek nomor 3 sampai 6 dari `projects.ts`.
- [ ] Isi data sertifikasi asli di `content.ts` (KarirNex, English, dan BNSP; data BNSP saat ini masih menyalin Dbimbing).
- [ ] Periksa tautan PDF sertifikat; saat ini beberapa tombol masih mengarah ke PDF Hompimpa.
- [ ] Tambahkan tombol sertifikat untuk Hompimpa dan rapikan badge “Web”.
- [ ] Rapikan nama file agar menggunakan huruf kecil, tanpa spasi atau karakter khusus.
- [ ] Sesuaikan `content.ts` dengan CV terbaru:
  - Freelance Back-End Developer (Oktober 2025–sekarang).
  - Magang BID TIK (Maret–Juli 2025; 10 staf dan 2 admin).
  - 3D Animator di Hompimpa (Januari 2019–Juni 2021).
  - IPK 3,55; lulus Agustus 2026.
  - Sertifikasi Dbimbing, LSP Untag, dan KarirNex.
- [ ] Ganti teks lama yang masih menyebut “magang” pada `about.facts` dan `contact.blurb`.
- [ ] Perbarui label foto yang masih menyebut “Web & Mobile Developer”.
- [ ] Pastikan data pendidikan dan sertifikat berada pada kategori Journey yang tepat.
- [ ] Hapus komponen About lama dan data yang sudah tidak digunakan.

### 13.3 Pemeriksaan teknis

- [ ] Periksa offset anchor (`--nav-h`) dan kompatibilitas dengan Lenis untuk navbar floating.
- [ ] Tambahkan/periksa `scroll-padding-top`, `:focus-visible`, dan aturan `prefers-reduced-motion` di `globals.css`.
- [ ] Periksa metadata SEO, Open Graph, dan favicon.
- [ ] Jalankan Lighthouse dan evaluasi Performance, SEO, serta Accessibility.
- [ ] Uji tampilan di beberapa ukuran layar, terutama HP.
- [ ] Jalankan `npm run build` sebelum commit dan push.
- [ ] Uji loading screen, kartu profil, dan interaksi PhotoStack di HP asli.
- [ ] Pastikan Lenis tidak mengizinkan scroll ketika loading berlangsung.
- [ ] Periksa seluruh tautan GitHub, demo, email, CV, dan sertifikat sebelum rilis.

## 14. Riwayat Versi

| Versi | Tanggal | Perubahan |
|---|---|---|
| v0.4 | 24 Nov 2026 | PRD siap dilanjutkan ke tahap setup |
| v0.5 | 27 Nov 2026 | Navbar dan Hero selesai; spesifikasi desain dan progress diperbarui |
| v0.6 | 1 Des 2026 | About Me selesai secara struktur; ditambahkan catatan foto, Education, dan Certifications |
| v0.7 | 1 Des 2026 | Latar disatukan melalui AuroraBackground; Journey, Portfolio, dan Contact ditambahkan |
| v0.8 | 1 Des 2026 | Loader dan ProfileCard ditambahkan; headline dan kartu mockup Hero disesuaikan; PhotoStack ditingkatkan |
| v0.9 | 7 Des 2026 | Journey disesuaikan dengan CV; detail proyek, struktur Notion, dan Skill Orbit diperbarui |
| v1.0 | 7 Des 2026 | Struktur dokumen dirapikan, istilah diseragamkan, kebutuhan dan progress dipisahkan, serta backlog tambahan disediakan |

## 15. Opsi Tambahan dan Backlog

Bagian ini khusus untuk ide, peningkatan, dan fitur opsional yang belum menjadi komitmen MVP. Centang item jika ingin dipertimbangkan atau dikerjakan. Item yang belum dipilih tidak wajib masuk ke rilis awal.

### 15.1 Peningkatan visual dan interaksi

- [ ] Menambahkan dark/light mode.
- [ ] Menambahkan efek 3D interaktif yang tetap ringan dan tidak mengganggu aksesibilitas.
- [ ] Menambahkan efek lanyard atau simulasi fisika pada ProfileCard.
- [ ] Menambahkan transisi halaman (page transition).
- [ ] Menambahkan efek stabilo pada kata kunci tertentu di About Me.
- [ ] Menambahkan animasi fade pada label foto About Me.
- [ ] Mengembangkan variasi animasi hover pada kartu proyek.
- [ ] Menambahkan opsi untuk mengurangi atau mematikan animasi dari pengaturan website.

### 15.2 Peningkatan konten dan portofolio

- [ ] Mengambil kartu mockup Hero secara otomatis dari proyek `Featured` di Notion.
- [ ] Menambahkan halaman detail khusus untuk setiap proyek.
- [ ] Menambahkan blog dengan halaman untuk setiap tulisan.
- [ ] Menambahkan analytics sederhana untuk melihat kunjungan dan interaksi.
- [ ] Menambahkan sinkronisasi GitHub (star, bahasa, dan update terakhir).
- [ ] Menambahkan filter proyek berdasarkan kategori atau teknologi.
- [ ] Menampilkan dokumentasi proyek berupa gambar, video, atau demo interaktif.

### 15.3 Penyempurnaan profil dan Journey

- [ ] Menyelesaikan pemilihan tiga foto asli untuk About Me.
- [ ] Menentukan apakah foto profil tetap menggunakan gaya `framed` atau beralih ke `cutout`.
- [ ] Memastikan seluruh data organisasi, pendidikan, pengalaman, dan sertifikasi sudah final.

### 15.4 Domain dan publikasi

- [ ] Membeli dan menghubungkan domain pribadi.
- [ ] Menambahkan halaman atau metadata khusus untuk kebutuhan berbagi di media sosial.
- [ ] Menyiapkan versi portofolio yang lebih ringkas untuk kebutuhan recruiter.
- [ ] Menambahkan tautan website ke CV, LinkedIn, dan profil profesional lainnya.

### 15.5 Keputusan yang perlu ditinjau

- [ ] Memilih proyek yang akan menjadi unggulan pada versi pertama.
- [ ] Meninjau kembali seluruh konten ID/EN agar konsisten dan natural.
- [ ] Menentukan fitur Fase 2 yang paling prioritas setelah MVP dirilis.
- [ ] Meninjau ulang backlog secara berkala dan memindahkan item terpilih ke rencana pengembangan.

---

> **Catatan:** Checklist pada bagian “Opsi Tambahan dan Backlog” merupakan daftar pilihan, bukan kewajiban rilis. Kebutuhan MVP tetap mengacu pada bagian Ruang Lingkup dan Kebutuhan Fungsional.
"""

output_path = "/mnt/data/prd.md"
pypandoc.convert_text(prd, "md", format="md", outputfile=output_path, extra_args=["--standalone"])
print(f"Berhasil membuat: {output_path}")
