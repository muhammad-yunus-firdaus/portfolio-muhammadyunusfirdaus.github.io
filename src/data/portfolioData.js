import { GenIcon } from 'react-icons';
import {
  FaBrain,
  FaDatabase,
  FaEnvelope,
  FaEye,
  FaGithub,
  FaInstagram,
  FaLaravel,
  FaLinkedin,
  FaNetworkWired,
  FaPhp,
  FaPython,
  FaTools,
} from 'react-icons/fa';

/* ─── Base URL for GitHub Pages ─── */
const BASE_URL = process.env.PUBLIC_URL || '';

export const githubUrl = 'https://github.com/muhammad-yunus-firdaus';

export const profilePhoto = `${BASE_URL}/thumbs/profile/profile.webp`;

/* ─── Featured project ─── */
export const featuredProject = {
  id: {
    title: 'Penghitung buah tomat',
    description:
      'Arahkan kamera ke tomat, dan program ini langsung menghitung jumlahnya. Tidak perlu lagi menghitung satu per satu setelah panen.',
  },
  en: {
    title: 'Tomato counter',
    description:
      'Point a camera at the tomatoes and this program counts them on the spot. No more counting one by one after harvest.',
  },
  year: '2026',
  technologies: 'Python, YOLOv8, OpenCV',
  // Paths of the demo video and its poster. The illustration is shown while the video is empty.
  video: '',
  poster: '',
  illustration: {
    id: `${BASE_URL}/Images/deteksi-tomat/ilustrasi-id.svg`,
    en: `${BASE_URL}/Images/deteksi-tomat/ilustrasi-en.svg`,
  },
};

/* ─── Projects ─── */
// Each gallery starts with the image shown on the card
export const projects = [
  {
    id: {
      title: 'Pemesanan lapangan futsal',
      description:
        'Cek jadwal kosong, pilih lapangan, lalu pesan. Pengelola mengatur lapangan dan semua pesanan dari satu tempat.',
      role: 'Peran saya: membangun seluruh aplikasi.',
    },
    en: {
      title: 'Futsal court booking',
      description:
        'Check free slots, pick a court, and book. The manager handles courts and every order in one place.',
      role: 'My role: built the whole application.',
    },
    year: '2024',
    technologies: 'Laravel, MySQL, Bootstrap',
    thumb: `${BASE_URL}/thumbs/projects/Lapangan_User.webp`,
    gallery: [
      {
        label: 'User',
        images: [
          { src: `${BASE_URL}/Images/futsal/user/Lapangan_User.webp`, id: 'Pilihan lapangan dan harganya', en: 'Available courts and prices' },
          { src: `${BASE_URL}/Images/futsal/user/Jadwal_User.webp`, id: 'Kalender ketersediaan lapangan', en: 'Court availability calendar' },
          { src: `${BASE_URL}/Images/futsal/user/Pemesanan_Lapangan_User.webp`, id: 'Formulir pemesanan dengan estimasi biaya', en: 'Booking form with a cost estimate' },
          { src: `${BASE_URL}/Images/futsal/user/Riwayat_Pesanan_User.webp`, id: 'Riwayat pesanan pengguna', en: 'User booking history' },
          { src: `${BASE_URL}/Images/futsal/user/Dashboard_User.webp`, id: 'Dashboard pengguna dengan pertandingan terdekat', en: 'User dashboard with the next match' },
          { src: `${BASE_URL}/Images/futsal/user/Login.webp`, id: 'Halaman masuk', en: 'Login page' },
        ],
      },
      {
        label: 'Admin',
        images: [
          { src: `${BASE_URL}/Images/futsal/admin/Dashboard_Admin.webp`, id: 'Dashboard admin dengan ringkasan pemesanan', en: 'Admin dashboard with a booking summary' },
          { src: `${BASE_URL}/Images/futsal/admin/Jadwal_Booking_Admin.webp`, id: 'Kalender jadwal lapangan', en: 'Court schedule calendar' },
          { src: `${BASE_URL}/Images/futsal/admin/Kelola_Booking_Admin.webp`, id: 'Daftar pemesanan beserta statusnya', en: 'Booking list with statuses' },
          { src: `${BASE_URL}/Images/futsal/admin/Tambah_Booking_Admin.webp`, id: 'Formulir pemesanan baru', en: 'New booking form' },
          { src: `${BASE_URL}/Images/futsal/admin/Kelola_Lapangan_Admin.webp`, id: 'Daftar tiga lapangan dan harga sewanya', en: 'List of three courts and their rental prices' },
          { src: `${BASE_URL}/Images/futsal/admin/Tambah_Lapangan_Admin.webp`, id: 'Formulir tambah lapangan', en: 'Add court form' },
          { src: `${BASE_URL}/Images/futsal/admin/Kelola_Pengguna_Admin.webp`, id: 'Daftar pengguna', en: 'User list' },
          { src: `${BASE_URL}/Images/futsal/admin/Tambah_Pengguna_Admin.webp`, id: 'Formulir tambah pengguna', en: 'Add user form' },
          { src: `${BASE_URL}/Images/futsal/admin/Login.webp`, id: 'Halaman masuk', en: 'Login page' },
        ],
      },
    ],
    repo: `${githubUrl}/pemesanan_lapangan_futsal`,
  },
  {
    id: {
      title: 'Manajemen tugas',
      description:
        'Tugas, jadwal hari ini, dan deadline terdekat terlihat di satu halaman, jadi tidak ada yang terlewat.',
      role: 'Peran saya: membangun seluruh aplikasi.',
    },
    en: {
      title: 'Task management',
      description:
        'Tasks, today\'s schedule, and the nearest deadlines on one page, so nothing slips by.',
      role: 'My role: built the whole application.',
    },
    year: '2025',
    technologies: 'Python, Django, SQLite',
    thumb: `${BASE_URL}/thumbs/projects/Dashboard_1.webp`,
    gallery: [
      {
        images: [
          { src: `${BASE_URL}/Images/manajemen-tugas/Dashboard_1.webp`, id: 'Dashboard dengan progres dan jadwal hari ini', en: 'Dashboard with progress and today\'s schedule' },
          { src: `${BASE_URL}/Images/manajemen-tugas/Dashboard_2.webp`, id: 'Dashboard dengan acara dan deadline terdekat', en: 'Dashboard with upcoming events and deadlines' },
          { src: `${BASE_URL}/Images/manajemen-tugas/Daftar_Tugas.webp`, id: 'Daftar tugas dengan filter kategori dan prioritas', en: 'Task list with category and priority filters' },
          { src: `${BASE_URL}/Images/manajemen-tugas/Detail_Tugas.webp`, id: 'Detail tugas dengan subtugas', en: 'Task details with subtasks' },
          { src: `${BASE_URL}/Images/manajemen-tugas/Jadwal_hari_ini.webp`, id: 'Jadwal harian dan formulir tambah aktivitas', en: 'Daily schedule and add activity form' },
          { src: `${BASE_URL}/Images/manajemen-tugas/Evaluasi_mingguan.webp`, id: 'Evaluasi mingguan dan riwayatnya', en: 'Weekly review and its history' },
          { src: `${BASE_URL}/Images/manajemen-tugas/Kegiatan_acara.webp`, id: 'Daftar kegiatan dan acara', en: 'Events list' },
          { src: `${BASE_URL}/Images/manajemen-tugas/Login.webp`, id: 'Halaman masuk', en: 'Login page' },
        ],
      },
    ],
    repo: `${githubUrl}/django-to-do-list`,
  },
  {
    id: {
      title: 'Klasifikasi merek sepatu',
      description:
        'Mengenali sepatu Adidas, Converse, dan Nike dari foto. Saat diuji, 106 dari 114 foto ditebak benar.',
      role: 'Peran saya: menguji model.',
    },
    en: {
      title: 'Shoe brand classifier',
      description:
        'Recognizes Adidas, Converse, and Nike shoes from a photo. In testing, it got 106 of 114 photos right.',
      role: 'My role: tested the model.',
    },
    year: '2025',
    technologies: 'Python, TensorFlow, MobileNet',
    thumb: `${BASE_URL}/thumbs/projects/Model_accuracy_2.2.webp`,
    isChart: true, // Shown whole, not cropped to fill the frame
    gallery: [
      {
        images: [
          { src: `${BASE_URL}/Images/klasifikasi-sepatu/Model_accuracy_2.2.webp`, id: 'Grafik akurasi model selama pelatihan', en: 'Model accuracy chart during training' },
          { src: `${BASE_URL}/Images/klasifikasi-sepatu/Confusion_matrix_4.1.webp`, id: 'Confusion matrix hasil uji tiga merek sepatu', en: 'Confusion matrix of test results for three shoe brands' },
          { src: `${BASE_URL}/Images/klasifikasi-sepatu/Model_loss_2.1.webp`, id: 'Grafik loss model selama pelatihan', en: 'Model loss chart during training' },
          { src: `${BASE_URL}/Images/klasifikasi-sepatu/4.webp`, id: 'Laporan hasil uji, akurasi 0,930 dari 114 gambar', en: 'Test report, 0.930 accuracy on 114 images' },
          { src: `${BASE_URL}/Images/klasifikasi-sepatu/1.webp`, id: 'Kode penyusunan model MobileNet', en: 'Code that builds the MobileNet model' },
          { src: `${BASE_URL}/Images/klasifikasi-sepatu/6.webp`, id: 'Kode uji satu gambar, hasilnya adidas', en: 'Code testing one image, predicted as adidas' },
        ],
      },
    ],
  },
];

/* ─── Experience ─── */
export const workExperience = [
  {
    id: {
      title: 'Teknisi hardware lepas',
      detail: 'Des 2022 sampai Feb 2026',
      description:
        'Mengganti baterai, keyboard, dan LCD. Membersihkan laptop, mengganti pasta prosesor, memasang SSD dan Windows.',
    },
    en: {
      title: 'Freelance hardware technician',
      detail: 'Dec 2022 to Feb 2026',
      description:
        'Replaced batteries, keyboards, and LCDs. Cleaned laptops, replaced thermal paste, installed SSDs and Windows.',
    },
    photos: [
      {
        id: 'Foto servis laptop',
        en: 'Laptop repair photos',
        images: [
          `${BASE_URL}/Images/freelance/laptop/1.webp`,
          `${BASE_URL}/Images/freelance/laptop/2.webp`,
          `${BASE_URL}/Images/freelance/laptop/3.webp`,
          `${BASE_URL}/Images/freelance/laptop/4.webp`,
          `${BASE_URL}/Images/freelance/laptop/5.webp`,
          `${BASE_URL}/Images/freelance/laptop/6.webp`,
          `${BASE_URL}/Images/freelance/laptop/7.webp`,
          `${BASE_URL}/Images/freelance/laptop/8.webp`,
          `${BASE_URL}/Images/freelance/laptop/9.webp`,
        ],
      },
      {
        id: 'Foto servis HP',
        en: 'Phone repair photos',
        images: [
          `${BASE_URL}/Images/freelance/handphone/1.webp`,
          `${BASE_URL}/Images/freelance/handphone/2.webp`,
          `${BASE_URL}/Images/freelance/handphone/3.webp`,
        ],
      },
    ],
  },
  {
    id: {
      title: 'IT Support, magang',
      detail: 'The Lodge Maribaya, Apr sampai Agu 2022',
      description:
        'Memasang jaringan LAN, mengatur WiFi dan router, merawat komputer dan printer, dan mencadangkan data.',
    },
    en: {
      title: 'IT support intern',
      detail: 'The Lodge Maribaya, Apr to Aug 2022',
      description:
        'Installed LAN, configured WiFi and routers, maintained computers and printers, and backed up data.',
    },
  },
];

export const orgExperience = [
  {
    id: {
      title: 'Anggota HIMATIF',
      detail: 'Des 2023 sampai Apr 2025',
      description: 'Mengelola jadwal olahraga anggota dan ikut kepanitiaan kampus.',
    },
    en: {
      title: 'HIMATIF member',
      detail: 'Dec 2023 to Apr 2025',
      description: "Managed members' sports schedules and joined campus event committees.",
    },
  },
  {
    id: {
      title: 'Leader MIPS',
      detail: 'HIMATIF, 2024',
      description: 'Memimpin dan mengoordinasi kegiatan.',
    },
    en: {
      title: 'MIPS leader',
      detail: 'HIMATIF, 2024',
      description: 'Led and coordinated the event.',
    },
  },
  {
    id: {
      title: 'Desain dan dokumentasi seminar',
      detail: 'Riding The Waves Of Cyber Space, Apr 2024',
      description: 'Membuat poster, banner, sertifikat, dan dokumentasi.',
    },
    en: {
      title: 'Seminar design and documentation',
      detail: 'Riding The Waves Of Cyber Space, Apr 2024',
      description: 'Made posters, banners, certificates, and documentation.',
    },
  },
];

/* ─── Skills ─── */
// Same path as SiDjango. Importing the "si" set makes webpack parse 5 MB for one icon.
const DjangoIcon = GenIcon({
  tag: 'svg',
  attr: { viewBox: '0 0 24 24' },
  child: [
    {
      tag: 'path',
      attr: {
        d: 'M11.146 0h3.924v18.166c-2.013.382-3.491.535-5.096.535-4.791 0-7.288-2.166-7.288-6.32 0-4.002 2.65-6.6 6.753-6.6.637 0 1.121.05 1.707.203zm0 9.143a3.894 3.894 0 00-1.325-.204c-1.988 0-3.134 1.223-3.134 3.365 0 2.09 1.096 3.236 3.109 3.236.433 0 .79-.025 1.35-.102V9.142zM21.314 6.06v9.098c0 3.134-.229 4.638-.917 5.937-.637 1.249-1.478 2.039-3.211 2.905l-3.644-1.733c1.733-.815 2.574-1.53 3.109-2.625.561-1.121.739-2.421.739-5.835V6.059h3.924zM17.39.021h3.924v4.026H17.39z',
      },
      child: [],
    },
  ],
});

export const skills = [
  { icon: FaPython, id: 'Python', en: 'Python' },
  { icon: FaPhp, id: 'PHP', en: 'PHP' },
  { icon: FaLaravel, id: 'Laravel', en: 'Laravel' },
  { icon: DjangoIcon, id: 'Django', en: 'Django' },
  { icon: FaDatabase, id: 'SQL', en: 'SQL' },
  { icon: FaBrain, id: 'Machine learning', en: 'Machine learning' },
  { icon: FaEye, id: 'YOLOv8 dan OpenCV', en: 'YOLOv8 and OpenCV' },
  { icon: FaNetworkWired, id: 'Jaringan', en: 'Networking' },
  { icon: FaTools, id: 'Perbaikan hardware', en: 'Hardware repair' },
];

/* ─── Certificates ─── */
// Run "node scripts/make-thumbs.js" after adding one, the cards use the small versions
export const certificates = [
  {
    image: 'Sertifikat AWS AI Academy - Muhammad Yunus Firdaus.webp',
    title: 'AWS AI Academy',
    issuer: 'Dicoding, AWS AI Academy',
    year: '2026',
    category: 'bootcamp',
  },
  {
    image: 'Belajar Dasar Cloud dan Gen AI di AWS.webp',
    title: 'Belajar Dasar Cloud dan Gen AI di AWS',
    issuer: 'Dicoding, AWS AI Academy',
    year: '2026',
    category: 'bootcamp',
    link: 'https://dicoding.com/certificates/1OP8R8VN1ZQK',
  },
  {
    image: 'Belajar Machine Learning untuk Pemula.webp',
    title: 'Belajar Machine Learning untuk Pemula',
    issuer: 'Dicoding, AWS AI Academy',
    year: '2026',
    category: 'bootcamp',
    link: 'https://dicoding.com/certificates/98XW01OKWXM3',
  },
  {
    image: 'Spec-Driven Development dengan Kiro.webp',
    title: 'Spec-Driven Development dengan Kiro',
    issuer: 'Dicoding, AWS AI Academy',
    year: '2026',
    category: 'bootcamp',
    link: 'https://dicoding.com/certificates/NVP7NLE64ZR0',
  },
  {
    image: 'Memulai Pemrograman dengan Python.webp',
    title: 'Memulai Pemrograman dengan Python',
    issuer: 'Dicoding, AWS AI Academy',
    year: '2026',
    category: 'bootcamp',
    link: 'https://dicoding.com/certificates/72ZDJ35LQZYW',
  },
  {
    image: 'Prompt_Engineering.webp',
    title: 'Prompt Engineering Untuk Software Developer',
    issuer: 'Dicoding',
    year: '2025',
    category: 'bootcamp',
  },
  {
    image: 'Belajar_Dasar_AI.webp',
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding',
    year: '2025',
    category: 'bootcamp',
  },
  {
    image: 'Introduction Back End Development.webp',
    title: 'Introduction Back End Development',
    issuer: 'Meta',
    year: '2025',
    category: 'course',
  },
  {
    image: 'Programming In Python.webp',
    title: 'Programming In Python',
    issuer: 'Meta',
    year: '2025',
    category: 'course',
  },
  {
    image: 'Work Smarter With Microsoft Excel.webp',
    title: 'Work Smarter With Microsoft Excel',
    issuer: 'Microsoft',
    year: '2025',
    category: 'course',
  },
  {
    image: 'Leader_Himatif.webp',
    title: 'Leader MIPS 2024',
    issuer: 'HIMATIF',
    year: '2024',
    category: 'committee',
  },
  {
    image: 'Panitia_Riding The Waves Of Cyber Space _Muhammad Yunus Firdaus.webp',
    title: 'Riding The Waves Of Cyber Space',
    issuer: 'HIMATIF',
    year: '2024',
    category: 'committee',
  },
  {
    image: 'Panitia Kegiatan Ramadhan.webp',
    title: 'Panitia Kegiatan Ramadhan',
    issuer: 'HIMATIF',
    year: '2024',
    category: 'committee',
  },
  {
    image: 'Sertifikat 7 Dec.webp',
    title: 'Artificial Intelligence',
    issuer: 'TrRecPro',
    year: '2023',
    category: 'seminar',
  },
  {
    image: 'E-Certificate Excel.webp',
    title: 'Microsoft Excel Basic',
    issuer: 'Coding Studio',
    year: '2023',
    category: 'seminar',
  },
];

/* ─── Contact ─── */
export const contacts = [
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'yunusfirdauss123@gmail.com',
    href: 'mailto:yunusfirdauss123@gmail.com',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'Muhammad Yunus Firdaus',
    href: 'https://www.linkedin.com/in/muhammad-yunus-firdaus-692623334/',
  },
  { icon: FaGithub, label: 'GitHub', value: 'muhammad-yunus-firdaus', href: githubUrl },
  { icon: FaInstagram, label: 'Instagram', value: '@mhmmadynss', href: 'https://instagram.com/mhmmadynss' },
];
