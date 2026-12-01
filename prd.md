# PRD: Personal Branding Website (Portfolio)

> Status: Draft v0.8 (Loader, kartu profil interaktif, Software Engineer) | Owner: Faril | Terakhir diperbarui: 1 Des 2026

## 1. Ringkasan
Website portofolio satu halaman (single-page scroll) untuk memperkenalkan diri, menampilkan project, dan menghubungkan ke profil profesional (LinkedIn, GitHub, dll). Dibangun untuk **branding pribadi jangka panjang**, sekaligus mendukung lamaran magang/kerja.

## 2. Tujuan
- Menjadi "CV hidup" yang bisa dipublikasikan dan dibagikan lewat satu link.
- Menampilkan project dengan rapi (deskripsi, tech stack, link demo/GitHub).
- Memudahkan update konten tanpa menyentuh kode.
- Memberi kesan profesional, modern, dan berbeda lewat desain minimalis + satu elemen visual unggulan.

## 3. Target Pengunjung
| Pengunjung | Yang dicari |
|---|---|
| Recruiter / HRD | Skill, project, pengalaman, cara menghubungi |
| Dosen / pembimbing | Kemampuan teknis, hasil karya |
| Developer / kolega | Project, tech stack, link GitHub |

**Aksi utama pengunjung:** lihat project, buka LinkedIn/GitHub, unduh CV, hubungi.

## 4. Ruang Lingkup

### 4.1 MVP (Fase 1)
- Single-page scroll dengan section: Hero, About Me, Journey (Kerja & magang, Pendidikan, Sertifikasi), Portofolio (Proyek, Keahlian), Contact; Notes opsional
- **Section Projects:**
  - Home menampilkan **maksimal 5 project** terbaru/unggulan
  - Jika lebih dari 5, muncul tombol **"See all"** menuju halaman `/projects` berisi semua project
  - Project baru di Notion otomatis muncul (urut berdasarkan `Order`/tanggal)
  - Tiap card berisi: mockup project, judul, deskripsi, link GitHub, framework, database, dan pengujian
  - Bentuk tampilan: **list horizontal** (card digeser ke kanan; swipe di mobile, scroll/tombol panah di desktop)
- Toggle bahasa **ID / EN** + deteksi bahasa browser otomatis
- Konten dikelola lewat **Notion (database)**
- Link keluar: LinkedIn, GitHub, email
- Tombol unduh CV (PDF)
- Responsive (mobile-first)
- SEO dasar + preview saat dibagikan (Open Graph)
- Animasi halus sesuai bagian 8 (GSAP + Lenis)

### 4.2 Fase 2
- Efek 3D interaktif (opsional, hanya jika tetap selaras dengan gaya minimalis)
- Dark/light mode
- Sinkronisasi data GitHub (star, bahasa, update terakhir)
- Blog penuh (halaman per tulisan)
- Analytics sederhana
- Halaman detail per project (problem, solusi, hasil, screenshot)

### 4.3 Di luar lingkup
- Login untuk pengunjung (website sepenuhnya publik)
- Sinkronisasi data profil LinkedIn (tidak ada API publik yang praktis; hanya link/badge)
- Admin panel custom (digantikan Notion)

## 5. Kebutuhan Fungsional
| ID | Kebutuhan | Prioritas |
|---|---|---|
| F1 | Menampilkan daftar project dari Notion (judul, deskripsi, framework, database, pengujian, link GitHub, mockup); home dibatasi 5 | Must |
| F1b | Halaman `/projects` ("See all") berisi seluruh project | Must |
| F2 | Toggle bahasa ID/EN; bahasa awal mengikuti browser | Must |
| F3 | Navigasi anchor ke tiap section (smooth scroll) | Must |
| F4 | Tombol unduh CV | Must |
| F5 | Link sosial (LinkedIn, GitHub, email) | Must |
| F6 | Konten ter-update otomatis setelah diubah di Notion (revalidate berkala) | Must |
| F7 | Kontak via `mailto:` (tanpa form) | Must |
| F8 | Section Notes/tulisan dari Notion | Should |
| F9 | Dark/light mode | Could |
| F10 | Data GitHub otomatis | Could |

## 6. Kebutuhan Non-Fungsional
- **Performa:** loading < 3 detik; skor Lighthouse > 90 (Performance, SEO, Accessibility)
- **Responsive:** nyaman di HP (target utama recruiter)
- **Aksesibilitas:** kontras cukup, navigasi keyboard, hormati `prefers-reduced-motion`
- **SEO:** meta tag, Open Graph, sitemap
- **Keamanan:** token Notion hanya di sisi server (environment variable), tidak terekspos ke browser

## 7. Struktur Data (Notion)

**Database `Projects`**
| Kolom | Tipe |
|---|---|
| Title_ID, Title_EN | Text |
| Description_ID, Description_EN | Text |
| Framework | Multi-select |
| Database | Multi-select |
| Testing | Multi-select / Text |
| GitHubURL, DemoURL | URL |
| Mockup | Files |
| Featured | Checkbox |
| Order | Number |
| Published | Checkbox |

**Database `Experience`** (periode, institusi/perusahaan, peran, deskripsi ID/EN)
**Database `Notes`** (opsional; judul, ringkasan, tanggal, URL/isi, ID/EN)

Teks statis (hero, about) disimpan di file terjemahan lokal. Saat ini bentuknya `src/data/dictionary.ts` (objek `en` dan `id`), bukan `id.json`/`en.json`.

## 8. Desain & Animasi
### 8.1 Karakter visual
- Background putih bersih, dominan *(pengecualian: area latar Hero memakai tema gelap, lihat 8.4)*
- Card abu-abu sangat muda, shadow tipis menyebar lembut, border abu-abu transparan
- Typography modern, hitam dan abu-abu, mudah dibaca
- Rounded corner secukupnya, border tipis
- Tanpa warna aksen mencolok *(pengecualian terbatas di Hero, lihat 8.4)*
- Ringan dan responsif di mobile

### 8.2 Palet warna
| Peran | Kegunaan | Hex |
|---|---|---|
| Primary Background | Background utama | `#FFFFFF` |
| Secondary Background | Section alternatif | `#F8F8F8` |
| Card Background | Card | `#F3F3F3` |
| Card Border | Garis pembatas | `#EAEAEA` |
| Primary Text | Judul & teks utama | `#171717` |
| Secondary Text | Deskripsi & metadata | `#777777` |

Tambahan yang dipakai di Navbar & Hero:
| Peran | Kegunaan | Hex |
|---|---|---|
| Charcoal | Corner bracket card Hero | `#2F343B` |
| Hero base | Latar section Hero | `#0A1020` |
| Hero mesh | Midnight Blue / Slate / Charcoal | `#1B2F6B` / `#3B4A63` / `#2B3442` |
| Status | Titik "terbuka untuk..." | hijau (`green-500`) |
| About Me aksen | Cahaya berputar di tepi card About | sky-300 (`rgba(125,211,252,0.95)`) |
| About Me latar | Sama dengan Hero (mesh gelap, `#0A1020`) | lihat Hero |
| Tool brand | Warna asli tiap tool (jika ikon tool dipakai lagi) | Laravel `#FF2D20`, Flutter `#02A8F4`, VS Code `#007ACC`, Postman `#FF6C37`, Figma `#F24E1E` |

### 8.2.1 Typography
| Penggunaan | Font |
|---|---|
| Hero title & judul section | Satoshi |
| Header/body, navbar, project card | Plus Jakarta Sans |
| Deskripsi | Inter |

| Elemen | Ukuran | Weight |
|---|---|---|
| Hero Heading | 64–88 px | 600–700 |
| Section Heading | 36–48 px | 600 |
| Card Title | 20–24 px | 600 |
| Body Text | 15–17 px | 400 |
| Navbar | 13–15 px | 500 |
| Metadata | 11–13 px | 400–500 |

Catatan: Plus Jakarta Sans dan Inter tersedia di Google Fonts (`next/font/google`). Satoshi berasal dari Fontshare, jadi file font diunduh lalu dimuat lewat `next/font/local`. Ukuran hero/heading memakai `clamp()` supaya turun otomatis di mobile.

**Penyesuaian:** nama di Hero memakai `clamp(2.25rem, 4vw, 3.9rem)` (maks. sekitar 62 px) agar "Faril Rahman" muat satu baris di dalam card, lebih kecil dari target 64–88 px di tabel di atas.

### 8.3 Motion design
Prinsip: halus dan elegan, bukan ramai/futuristik. Efek 3D tidak masuk MVP.

| Elemen | Animasi | Status |
|---|---|---|
| Loading | Hitungan 0 sampai 100 + tulisan "Faril Portfolio" yang terbang ke logo navbar | Selesai (diubah) |
| Hero Title | ~~Split text reveal~~ → fade in + slide up per kata | Selesai (diubah) |
| Hero Role | Typewriter + garis yang memanjang | Selesai (baru) |
| Subtitle | Fade up | Selesai |
| Profile Image | Kartu ID 3D yang bisa diputar (drag atau tombol) | Selesai (diubah) | Navbar | Smooth fade + mengecil saat scroll | Selesai |
| Section | Selesai di semua section; transisi antar-section sedikit overlapping | Selesai di About Me; belum di section lain |
| Project Card | Image clip reveal | Belum (kartu Hero memakai fade + scale) |
| Project Hover | Subtle image zoom | Selesai di kartu Hero |
| Image | Parallax ringan | Selesai di latar Hero (mouse) |
| Button | ~~Magnetic hover~~ → hover lift + shadow | Selesai (diubah) |
| Page Transition | Fade transition | Belum dicatat |

Aturan: hormati `prefers-reduced-motion`, nonaktifkan/ringankan efek berat (magnetic, parallax) di perangkat sentuh.
Status: di Hero, seluruh animasi masuk, latar, dan parallax mati saat `prefers-reduced-motion: reduce`; parallax dan gerak melayang kartu hanya aktif di desktop dengan mouse.

### 8.4 Implementasi terkini: Navbar & Hero (lihat 8.5 untuk About Me)

**Navbar** (`src/components/Navbar.tsx`)
- Bentuk **floating pill** di tengah atas (`max-w-4xl`, jarak 16 px dari tepi).
- Gaya **glossy terang**: gradasi putih ke `#E9E9E9`, garis highlight putih 1 px di tepi atas (inset shadow), border tipis, bayangan lembut yang menebal saat scroll.
- Logo dua nada: "Faril" tebal + "Portfolio" abu-abu (disembunyikan di layar sangat kecil).
- Menu: Tentang, Proyek, Pengalaman, Keahlian, Kontak. **Link aktif otomatis** mengikuti section yang terlihat (IntersectionObserver, garis pantau di tengah layar).
- **Toggle ID/EN** berbentuk segmented.
- Saat scroll lebih dari 24 px: tinggi mengecil (`h-14` ke `h-12`).
- **Menu mobile** terbuka di dalam pill yang sama.
- Aksesibilitas: `aria-current` pada link aktif, `aria-label="Main"`, `aria-controls` pada tombol menu, `aria-pressed` pada toggle bahasa.

**Hero** (`src/components/Hero.tsx`)
- Seluruh isi dibungkus **satu card putih** (sudut 30 px, soft shadow), dengan **corner bracket charcoal** di empat sudut dalam dan **glow pulse** (halo) di belakangnya.
- **Layout desktop:** tiga kolom, teks di kiri, kartu mockup di tengah, foto di kanan. **Mobile:** foto di atas, teks, lalu tiga kartu mockup sejajar.
- **Isi teks (atas ke bawah):**
  1. Lencana status dengan titik hijau berdenyut ("Terbuka untuk kolaborasi, kerja & magang" / "Open to collaborate, work & intern")
  2. Nama "Faril Rahman" satu baris (fade in + slide up)
  3. Peran "WEB & MOBILE DEVELOPER" huruf kapital berjarak, dengan garis dan efek typewriter
  4. Deskripsi singkat
  5. Tombol **Lihat Proyek** dan **Unduh CV**
  6. Email dan ikon sosial (email, GitHub, LinkedIn)
- **Kartu mockup (3):** Flutter Developer, Laravel Developer, UI/UX Design. Gambar dari `public/mockups/`, melayang pelan di desktop, naik dan gambar zoom saat hover. Placeholder abu-abu tampil jika gambar kosong.
- **Foto:** mode `framed` (kotak membulat, dipakai sekarang) atau `cutout` (PNG tanpa background di lingkaran abu-abu), diatur lewat konstanta `PHOTO_STYLE`.
- **Latar section (di luar card):** tema Midnight Blue + Slate + Charcoal dengan mesh gradient, 6 orb (2 besar melayang diagonal, 4 kecil naik turun), 5 glass bubble transparan, dan 50 partikel. Semua bergerak pelan dengan arah, durasi, dan titik awal yang diacak. **Parallax** mengikuti mouse (dapat dimatikan lewat `PARALLAX = false`; kecepatan lewat `SPEED`).
- **Latar section (Update):** memakai `AuroraBackground` varian `a` (lihat 8.6); parallax mouse pada latar dihapus.
- **Micro interaction:** tombol hover lift + shadow, ikon sosial membesar saat hover, kartu mockup melayang.
- **Teks hero** ada di `src/data/dictionary.ts` bagian `hero` (`status`, `name`, `role`, `title`, `subtitle`, `ctaProjects`, `ctaCv`, `ctaContact`, `toolsLabel`) untuk ID dan EN.
- **Headline peran:** "Software Engineer" (sebelumnya "Web & Mobile Developer"), supaya mencakup Back-End, web, mobile, API, dan data sesuai CV. Detail teknologi ada di subtitle.
- **Status:** "Terbuka untuk kerja & kolaborasi" (lulusan, bukan lagi mencari magang).
- **Kartu mockup (3):** Flutter Developer, Laravel Developer, Back-End & API (menggantikan UI/UX Design karena tidak ada di CV).
- **Typewriter:** kursor selalu terlihat dan berkedip tegas (nyala-mati, GSAP), tetap berkedip setelah selesai mengetik; tanpa animasi saat `prefers-reduced-motion`.
- **Mulai setelah loading:** semua animasi Hero menunggu `useIntroPhase() !== "loading"` (lihat 8.9).
- Latar memakai `AuroraBackground` varian `a`; parallax mouse latar dihapus.

### 8.5 Implementasi terkini: About Me

**About Me** (`src/components/AboutMe.tsx`, `src/components/PhotoStack.tsx`). Menggantikan fungsi `About` lama di `InfoSections.tsx`.
- **Aturan gaya:** seluruh CSS dan animasi berada di dalam komponen (kelas Tailwind + GSAP), sama seperti `Hero.tsx`; tidak ada keyframes di `globals.css`.
- **Latar:** memakai komponen bersama `AuroraBackground` (varian `b` + garis pemisah), bukan latar buatan sendiri. Hanya animasi masuk dan cahaya berputar di tepi card yang tetap berada di `AboutMe.tsx`.
- **Card putih:** sudut 32 px, bingkai tipis dengan cahaya biru (conic gradient) yang berputar di tepi, pola titik halus, corner bracket charcoal, garis pemisah vertikal antara foto dan teks.
- **Foto:** tumpukan 3 kartu (`PhotoStack`) yang berganti otomatis (looping) tiap 3,5 detik; jeda saat di-hover; transisi 800 ms; label dan indikator titik; cincin putus-putus dan tipis berputar pelan di belakang foto. Foto sementara masih memakai `profile.jpg`/`profile-removebg.png`; target 3 foto asli di `public/about/` (rasio 4:5, di bawah 200 KB).
- **Teks:** garis + kicker, judul muncul kata demi kata, 4 paragraf seragam (ID/EN, dari cerita Faril dan CV), rata kiri-kanan (`text-justify`; di HP bisa dibatasi `sm:text-justify hyphens-auto`), lalu blok "Currently exploring" (Web Dev, AI / ML, Data, Cybersecurity) berupa teks dengan pemisah titik, bukan pill.
- **Animasi:** entrance timeline sekali saat di-scroll; animasi latar looping dijeda saat section tidak terlihat; semua mati saat `prefers-reduced-motion`.
- **Dihapus dari rancangan sebelumnya:** pill teknologi dan lokasi/relokasi (`location`, `relocate`, `aboutFocus` kini tidak terpakai).
- **Data:** `dictionary.ts` bagian `about` (`kicker`, `headline`, `photoLabels`, `exploringLabel`, `exploring`) dan `content.ts` (`about.paragraphs`, `experience`, `skills`, `contact`).
- **Pengaturan cepat:** interval ganti foto (`setInterval` di `PhotoStack`), durasi transisi kartu, jarak blok exploring (`mt-*`, `pt-*`).
- **Tumpukan foto interaktif:** klik kartu depan langsung ke foto berikutnya, klik kartu belakang membawanya ke depan, geser kiri/kanan (HP dan mouse), titik indikator bisa diklik; timer autoplay ter-reset setiap ganti foto; kartu depan bisa dioperasikan keyboard (Tab, Enter, Spasi).
- **"Currently exploring" berwarna:** titik dan teks berwarna per item (Web Dev hijau, AI / ML biru, Data kuning, Cybersecurity merah); warna ditentukan berdasarkan urutan di `EXPLORING_COLORS`.
- Paragraf rata kiri.

**Perbedaan dengan rancangan awal (keputusan sadar)**
| Rancangan awal | Yang dibuat | Alasan |
|---|---|---|
| Latar putih bersih | Latar Hero gelap, card tetap putih | Memberi kontras dan depth; section lain tetap mengikuti palet putih |
| Tanpa warna aksen | Warna di latar Hero, partikel, titik status hijau | Terbatas di Hero; teks dan UI inti tetap hitam-putih-abu-abu |
| Split text reveal | Fade in + slide up per kata | Lebih sederhana dan tetap halus |
| Magnetic button | Hover lift + shadow | Lebih ringan dan aman di perangkat sentuh |
| `next-intl` | Context buatan sendiri (`LangProvider`) | Cukup untuk 2 bahasa; simpan pilihan di `localStorage`, ikut bahasa browser |
| `id.json` / `en.json` | `dictionary.ts` | Satu file bertipe TypeScript, terjemahan dijaga tetap sinkron |
| Daftar tool (ikon) di Hero | Kartu mockup project | Lebih informatif dan konsisten dengan data `Mockup` di Notion |
| About Me putih polos | Latar gelap ala Hero + card putih, tumpukan foto berganti | Konsisten dengan Hero dan lebih hidup |
| Pill teknologi di About | Dihapus; diganti teks "Currently exploring" | Lebih bersih; stack sudah ada di Skills |

### 8.6 Latar bersama: AuroraBackground

**`src/components/AuroraBackground.tsx`** adalah satu-satunya sumber latar gelap untuk semua section (Hero, About Me, Journey, Portofolio, Contact), supaya warna dan nuansa seragam.
- Isi: mesh gradient (`#0A1020` + Midnight Blue/Slate/Charcoal), 2 orb besar, 3 glass bubble (hanya layar ≥ 768 px), 14 partikel berkedip. Posisi deterministik agar server dan browser sama.
- Props: `variant` (`a` | `b` | `c`, membedakan posisi cahaya) dan `divider` (garis tipis gradasi di tepi atas section).
- Pola varian: Hero `a`, About Me `b`, Journey `a`, Portofolio `b`, Contact `c` (cahaya dari bawah, penutup halaman). Warna dasar sama, hanya posisi cahaya yang bergantian.
- Animasi latar dijeda otomatis saat section keluar layar (ScrollTrigger) dan mati saat `prefers-reduced-motion`.
- Animasi masuk tiap section tetap berada di komponen masing-masing (GSAP).
- Konsekuensi: parallax mouse pada latar Hero dihapus (latar kini milik komponen lain).

### 8.7 Journey (Pengalaman) dan Portofolio

**Struktur komponen**
| File | Peran |
|---|---|
| `TabbedSection.tsx` | Rangka yang dipakai ulang: judul section, tab bergaya glass, animasi masuk dan pindah tab, navigasi keyboard, serta potongan bersama `CardShell`, `Badge`, `Chip` |
| `Journey.tsx` | Isi section Pengalaman: data dari `content.ts` dikelompokkan per kategori (Kerja & magang, Pendidikan, Sertifikasi, Organisasi; tab kosong tidak ditampilkan) |
| `JourneyDetail.tsx` | Jendela detail (pop-up) saat "Lihat detail" diklik: gambar, teknologi, galeri, tautan |
| `Portfolio.tsx` | Isi section Portofolio: tab Proyek (data Notion, maksimal 6 kartu + tombol "Lihat semua" ke `/projects`) dan tab Keahlian (kelompok skill) |

**Kartu:** outline gradasi biru ke slate, isi putih ke biru muda, gambar opsional di atas (`cover`, atau `contain` untuk sertifikat), hover naik + glow. Kartu proyek menampilkan badge framework, judul, deskripsi 3 baris, baris chip Framework/Database/Pengujian, dan tautan GitHub.

**Navbar:** Tentang, Pengalaman, Portofolio, Kontak.

**Alasan satu `TabbedSection` untuk dua section:** gaya tab, latar, dan animasi cukup diubah di satu tempat.

### 8.8 Contact

**`src/components/Contact.tsx`**
- Card putih ke biru muda dengan outline gradasi, corner bracket charcoal, penanda judul (garis, label, garis), judul kata demi kata.
- Isi: blurb, lencana status, tombol **Kirim email** dan **Unduh CV**, alamat email dengan tombol **Salin** (fallback ke `mailto:` jika clipboard diblokir), tautan GitHub dan LinkedIn dari `content.ts`.
- Footer: © tahun dan nama, tautan "kembali ke atas". Tahun diisi lewat `useEffect` karena `new Date()` di Client Component diblokir Next.js 16 (Cache Components) saat prerender.
- Latar: `AuroraBackground` varian `c`.

### 8.9 Loading screen dan transisi intro

**`src/components/Loader.tsx`** + **`src/lib/intro.ts`**
- Urutan: latar polos `#0A1020` (tanpa aurora) → hitungan 0 sampai 100 (±2,2 detik, melambat mendekati 100) dengan garis progres tipis → angka memudar → tulisan "Faril Portfolio" muncul di tengah → jeda ±0,7 detik → tulisan mengecil dan terbang ke posisi logo di navbar (`id="nav-logo"`, posisi diukur dengan `getBoundingClientRect`) sambil layar terbuka → Hero mulai beranimasi.
- `intro.ts` menyimpan fase `loading` → `fly` → `done` (`useSyncExternalStore`). Hero dan Navbar membacanya lewat `useIntroPhase()`: Navbar muncul saat `fly` (logo disembunyikan sampai `done` agar tidak ganda), Hero mulai saat `fly`.
- Hanya berjalan sekali per muat ulang halaman; dilewati saat `prefers-reduced-motion`.
- Scroll dikunci selama loading. Jika Lenis tetap menggulir di balik layar loading, tambahkan `window.scrollTo(0, 0)` di awal fungsi `fly`.
- Catatan teknis: Navbar tidak lagi memakai offset `y` saat muncul agar posisi logo stabil saat diukur.

### 8.10 Kartu profil interaktif

**`src/components/ProfileCard.tsx`** (dipakai di Hero)
- Kartu ID 3D: sisi depan foto, sisi belakang berisi nama, peran, tanggal lahir (tanggal dan bulan saja, tanpa tahun karena situs publik), shio, dan MBTI.
- Interaksi: drag horizontal memutar kartu (sumbu tegak) dengan inersia lalu berhenti tepat di depan atau belakang; tombol "Putar kartu" di kedua sisi untuk flip cepat dan petunjuk; scroll vertikal di HP tetap jalan (`touch-action: pan-y`).
- Teknis: CSS 3D (`perspective`, `rotateY`, `backface-visibility`) digerakkan GSAP, tanpa Three.js. Sisi yang tersembunyi dinonaktifkan (`inert`). Saat `prefers-reduced-motion`, putaran instan.
- Teks kartu ada di `dictionary.ts` bagian `hero.card` (ID/EN).
- Efek lanyard/fisika ditunda ke Fase 2.

## 9. Tech Stack
| Kebutuhan | Pilihan |
|---|---|
| Framework | Next.js (App Router) |
| Bahasa | TypeScript |
| Styling | Tailwind CSS (v4) |
| Konten | Notion API |
| i18n | Context buatan sendiri (`src/lib/i18n.tsx`) + `src/data/dictionary.ts` *(next-intl dipertimbangkan jika butuh SEO per bahasa)* |
| Animasi | GSAP (+ ScrollTrigger) |
| Smooth scroll | Lenis |
| Ikon | `react-icons` (set `fa6` untuk ikon sosial) |
| Hover sederhana | CSS Transition |
| 3D | Tidak dipakai di MVP (opsional Fase 2) |
| Hosting | Vercel |
| Domain | `.vercel.app` dulu (domain sendiri nanti opsional) |

## 10. Metrik Keberhasilan
- Website online sebelum mulai apply magang/kerja
- Lighthouse > 90, loading < 3 detik
- Update project baru bisa dilakukan hanya lewat Notion, tanpa deploy manual
- Link website dipakai di CV dan LinkedIn

## 11. Rencana Bertahap
1. **Setup:** inisialisasi Next.js + TypeScript + Tailwind, deploy awal ke Vercel
2. **Konten:** database Notion + integrasi API
3. **UI:** semua section + responsive *(Navbar, Hero, About Me, Journey, Portofolio, Contact selesai; isi Education/Certifications menunggu data)*
4. **i18n:** toggle ID/EN + terjemahan *(toggle, deteksi bahasa, dan teks Navbar/Hero selesai)*
5. **Polish:** animasi ringan, SEO, Lighthouse *(animasi Navbar/Hero selesai; SEO dan Lighthouse belum)*
6. **Launch:** domain, share ke LinkedIn/CV
7. **Fase 2:** 3D, GitHub sync, blog

## 12. Pertanyaan Terbuka
- [x] Arah animasi & palet warna (lihat bagian 8)
- [x] Font (lihat 8.2.1)
- [x] Domain: `.vercel.app` dulu
- [x] Kontak: `mailto` saja
- [x] Layout daftar project di home: list horizontal (lihat bagian 4.1)
- [x] Layout Hero: teks, kartu mockup, foto (lihat 8.4)
- [x] Gaya Navbar: floating pill glossy terang (lihat 8.4)
- [ ] Project mana saja yang tampil di versi pertama? (kandidat dari CV: Sistem Sewa Kos, Cuci Motor, Tiket Pesawat)
- [ ] Education: transkrip/ijazah ditampilkan sebagai ringkasan teks, gambar disensor + watermark, atau "tersedia atas permintaan"?
- [ ] Certifications: foto bukti, tanggal terbit, masa berlaku, materi yang dipelajari, link verifikasi
- [ ] Tiga foto asli untuk tumpukan foto About Me
- [ ] Foto profil: tetap `framed` atau pakai PNG tanpa background (`cutout`)? Foto saat ini masih memuat watermark waktu di pojok kanan bawah.
- [ ] Kartu mockup Hero: tetap statis (array `cards`) atau diambil dari project `Featured` di Notion?
- [x] Transisi dari Hero (gelap) ke section berikutnya: semua section gelap dengan garis pemisah (`divider`)
- [ ] Bagian Education/Certifications sudah ada sebagai tab di Journey: isi data (transkrip/ijazah disensor atau ringkasan teks, tanggal dan masa berlaku sertifikat) masih menunggu keputusan
- [ ] Efek lanyard/fisika untuk kartu profil (Fase 2)
- [ ] Label foto About berganti dengan fade
- [ ] Penanda stabilo pada kata kunci di paragraf About (opsional)


## 13. Progress & Catatan Perubahan

| Bagian | Status | Catatan |
|---|---|---|
| Navbar | Selesai | Floating pill glossy, link aktif, toggle ID/EN, menu mobile |
| Hero | Selesai | Teks, kartu mockup, foto, animasi |
| Teks Hero (ID/EN) | Selesai | Di `dictionary.ts` |
| About Me | Selesai (menunggu foto asli) | Card berbingkai cahaya, tumpukan 3 foto, teks ID/EN, blok "Currently exploring" |
| Journey (Pengalaman) | Selesai | Tab Kerja & magang, Pendidikan, Sertifikasi; detail pop-up |
| Portofolio | Selesai | Tab Proyek (Notion) dan Keahlian |
| Contact | Selesai | Salin email, unduh CV, tautan sosial, footer |
| Latar bersama (AuroraBackground) | Selesai | Dipakai semua section |
| Education & Certifications | Digabung ke Journey | Isi data (transkrip/ijazah, sertifikat) masih menunggu keputusan |
| Loading screen | Selesai | Hitungan 0-100 → tulisan terbang ke navbar; sinkron dengan Hero dan Navbar |
| Kartu profil (ProfileCard) | Selesai | Kartu ID 3D yang bisa di-drag dan di-flip |

### 13.2 File yang terlibat
| File | Perubahan |
|---|---|
| `src/components/Navbar.tsx` | Ditulis ulang (floating pill, link aktif, segmented toggle) |
| `src/components/Hero.tsx` | Ditulis ulang (layout 3 kolom, card, animasi, latar) |
| `src/data/dictionary.ts` | Field `hero` diperluas (`status`, `name`, `role`, `ctaCv`, `toolsLabel`) |
| `src/app/globals.css` | Disarankan: `scroll-padding-top` (`--nav-h`, sekitar `5.5rem` untuk navbar melayang), `:focus-visible`, dan blok `prefers-reduced-motion` |
| `public/` | `profile.jpg`, `cv.pdf`, `mockups/` (tiga gambar kartu) |
| `src/components/AboutMe.tsx` | Baru (menggantikan `About` di `InfoSections.tsx`) |
| `src/components/PhotoStack.tsx` | Baru (tumpukan foto berganti otomatis) |
| `src/data/content.ts` | `about.paragraphs`, `experience`, `skills`, `contact` disesuaikan dengan CV |
| `src/data/dictionary.ts` | Blok `about` ditambahkan |
| `src/app/page.tsx` | Memakai `AboutMe` |
| `package.json` | Menambah dependensi `react-icons` |
| `src/components/AuroraBackground.tsx` | Baru: latar bersama (varian a/b/c, divider) |
| `src/components/TabbedSection.tsx` | Baru: rangka section bertab + kartu bersama |
| `src/components/Journey.tsx`, `JourneyDetail.tsx` | Baru: section Pengalaman + pop-up detail |
| `src/components/Portfolio.tsx` | Baru: section Portofolio (Proyek + Keahlian) |
| `src/components/Contact.tsx` | Baru: section Kontak |
| `src/components/Hero.tsx`, `AboutMe.tsx` | Latar lama dibuang, pakai `AuroraBackground` |
| `src/components/Loader.tsx` | Ditulis ulang (hitungan 0-100, tulisan terbang ke navbar) |
| `src/lib/intro.ts` | Baru: fase intro (`loading`/`fly`/`done`) untuk Loader, Hero, Navbar |
| `src/components/ProfileCard.tsx` | Baru: kartu profil 3D |
| `src/components/PhotoStack.tsx` | Klik dan geser untuk ganti foto |
| `src/components/Navbar.tsx` | Logo `id="nav-logo"`, muncul setelah fase `fly` |
| `src/data/dictionary.ts` | `hero.card`, role "Software Engineer", status dan subtitle baru |
| `src/app/layout.tsx` | Metadata disesuaikan dengan headline baru (disarankan) |

### 13.3 Catatan sebelum rilis
- `cv.pdf` di `public/` bisa diunduh siapa saja: ganti dengan versi tanpa nomor HP; riwayat git menyimpan versi lama, pertimbangkan repo private
- Env var `NOTION_TOKEN` dan `NOTION_PROJECTS_DS_ID` harus terisi di Vercel; buat ulang token Notion yang pernah terbagikan
- Kompres `profile.jpg` dan gambar di `mockups/` (di bawah sekitar 300 KB per file); foto About di bawah 200 KB
- Foto profil masih memuat watermark/stempel kecil: crop
- Notion: perbaiki "DODIGO" menjadi "DODIGI", isi kolom `Image` project
- Pindahkan data pendidikan dan sertifikat dari `experience`/`skills` ke section terpisah; hapus `About` lama dan data tak terpakai
- Cek offset anchor (`--nav-h`, Lenis) untuk navbar melayang
- Polish: Open Graph/SEO, favicon, Lighthouse, uji di HP; jalankan `npm run build` sebelum commit/push
- Sesuaikan `content.ts` dengan CV terbaru: Freelance Back-End Developer (Okt 2025 – sekarang), magang BID TIK (Mar – Jul 2025, 10 staf dan 2 admin), 3D Animator di Hompimpa (Jan 2019 – Jun 2021), IPK 3.55 (lulus Agt 2026), sertifikat Dbimbing, LSP Untag, KarirNex
- Ganti teks yang masih menyebut "magang" (`about.facts`, `contact.blurb`) dan label foto "Web & Mobile Developer"
- Ganti nama file bergaya aman (huruf kecil, tanpa spasi atau `&`): `Back-End-&-API-Integration-Showcase.png`, `Kelulusan 2.jpg`, dan foto About
- `cv.pdf` publik harus tanpa nomor HP
- Uji loading, kartu profil, dan klik foto di HP asli; cek Lenis tidak menggulir saat loading

### 13.4 Riwayat versi
| Versi | Tanggal | Perubahan |
|---|---|---|
| v0.4 | 24 Nov 2026 | PRD siap lanjut ke setup |
| v0.5 | 27 Nov 2026 | Navbar dan Hero selesai; bagian 8.3, 8.4, 9, 11, 12, dan 13 diperbarui |
| v0.6 | 1 Des 2026 | About Me selesai (8.5), pertanyaan terbuka baru (Education, Certifications, foto), catatan rilis (13.3) dipulihkan |
| v0.7 | 1 Des 2026 | Latar disatukan ke `AuroraBackground`; Journey, Portofolio, Contact selesai; bagian 8.6 sampai 8.8 ditambahkan |

| v0.8 | 1 Des 2026 | Loader baru dan transisi intro (8.9), ProfileCard 3D (8.10), headline Software Engineer, kartu mockup Hero disesuaikan CV, kursor berkedip, PhotoStack klik/geser, exploring berwarna |