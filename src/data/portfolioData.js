import {
  FaPython,
  FaPhp,
  FaBrain,
  FaEye,
  FaDatabase,
  FaTools,
  FaDesktop,
} from 'react-icons/fa';
import locales from './locales';

/* ─── Base URL for GitHub Pages ─── */
const BASE_URL = process.env.PUBLIC_URL || '';

/* ─── Social Links ─── */
export const socialLinks = {
  github: 'https://github.com/muhammad-yunus-firdaus',
  linkedin: 'https://www.linkedin.com/in/muhammad-yunus-firdaus-692623334/',
  instagram: 'https://instagram.com/mhmmadynss',
};

/* ─── Personal Info ─── */
export const personalInfo = {
  name: 'Muhammad Yunus Firdaus',
  roleId: 'Mahasiswa Teknik Informatika',
  roleEn: 'Informatics Engineering Student',
  universityId: 'Universitas Adhirajasa Reswara Sanjaya',
  universityEn: 'Adhirajasa Reswara Sanjaya University',
  facultyId: 'Teknologi Informasi',
  facultyEn: 'Information Technology',
  majorId: 'Teknik Informatika',
  majorEn: 'Informatics Engineering',
  email: 'yunusfirdauss123@gmail.com',
  cvUrl: '', // The CV link stays hidden while this is empty
  bioShort:
    'Saya adalah individu yang teliti dan bermotivasi tinggi dalam bekerja dengan pengalaman sebagai IT Support serta Teknisi Hardware dalam pemeliharaan perangkat dan infrastruktur jaringan. Memiliki minat yang mendalam dalam pengembangan teknologi web, cloud computing, machine learning, serta artificial intelligence (AI) untuk terus berkembang di industri teknologi modern.',
  bioLong:
    'Didukung keahlian dalam membangun aplikasi web fungsional serta kemampuan memanfaatkan teknologi AI untuk meningkatkan efisiensi kerja, saya siap memberikan kontribusi yang inovatif dan efektif bagi perusahaan, baik secara tim maupun individu.',
};


/* ─── Shoe classification test ─── */
// Rows = actual shoe, columns = model prediction, both in the order of `labels`
export const shoeTest = {
  labels: ['Adidas', 'Converse', 'Nike'],
  matrix: [
    [33, 3, 2],
    [0, 37, 1],
    [2, 0, 36],
  ],
};

export function getShoeTestTotals() {
  const { matrix } = shoeTest;
  return {
    total: matrix.flat().reduce((sum, n) => sum + n, 0),
    correct: matrix.reduce((sum, row, i) => sum + row[i], 0),
  };
}

/* ─── Skills ─── */
export const skills = [
  { nameId: 'Python', nameEn: 'Python', iconName: 'FaPython', isPython: true },
  { nameId: 'PHP', nameEn: 'PHP', iconName: 'FaPhp', color: '#777BB4' },
  { nameId: 'SQL', nameEn: 'SQL', iconName: 'FaDatabase', color: '#F29111' },
  { nameId: 'Machine Learning', nameEn: 'Machine Learning', iconName: 'FaBrain', color: '#FF6F61' },
  { nameId: 'Troubleshooting Hardware', nameEn: 'Hardware Troubleshooting', iconName: 'FaTools', color: '#6B7280' },
  { nameId: 'Instalasi Sistem Operasi', nameEn: 'Operating System Installation', iconName: 'FaDesktop', color: '#0078D4' },
];

/* ─── Icon Map (for dynamic rendering) ─── */
export const iconMap = {
  FaPython: FaPython,
  FaPhp: FaPhp,
  FaBrain: FaBrain,
  FaEye: FaEye,
  FaDatabase: FaDatabase,
  FaTools: FaTools,
  FaDesktop: FaDesktop,
};

/* ─── Projects ─── */
// The numbers come from the test matrix, so they always match the one in the hero
const getShoeResult = (lang) => {
  const { total, correct } = getShoeTestTotals();
  return locales[lang].shoeTest.summary(correct, total, Math.round((correct / total) * 100));
};

export const projects = [
  {
    id: {
      title: 'Klasifikasi Sepatu dengan CNN',
      type: 'kelompok',
      problem: 'Mengenali merek sepatu satu per satu secara manual memakan waktu.',
      work: 'Menguji model yang dibuat kelompok kami.',
      result: getShoeResult('id'),
    },
    en: {
      title: 'Shoe Classification with CNN',
      type: 'group project',
      problem: 'Identifying shoe brands one by one by hand takes time.',
      work: 'Tested the model our group built.',
      result: getShoeResult('en'),
    },
    year: '2025',
    technologies: ['Python', 'TensorFlow', 'MobileNet', 'CNN'],
    image: { src: `${BASE_URL}/Images/klasifikasi-sepatu/1.webp`, width: 1318, height: 524 },
    gallery: [
      {
        images: [
          `${BASE_URL}/Images/klasifikasi-sepatu/1.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/2.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/Model_loss_2.1.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/Model_accuracy_2.2.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/3.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/4.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/Confusion_matrix_4.1.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/5.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/6.webp`,
          `${BASE_URL}/Images/klasifikasi-sepatu/7.webp`,
        ],
      },
    ],
    demoLink: '', // The demo link stays hidden while this is empty
  },
  {
    id: {
      title: 'Deteksi dan Penghitungan Buah Tomat',
      type: 'kelompok',
      problem: 'Menghitung tomat hasil panen secara manual lama dan mudah salah.',
      work: 'Mengerjakan kode programnya.',
      result: 'Program mendeteksi dan menghitung tomat langsung dari kamera.',
    },
    en: {
      title: 'Tomato Detection and Counting',
      type: 'group project',
      problem: 'Counting harvested tomatoes by hand is slow and error-prone.',
      work: 'Worked on the program code.',
      result: 'The program detects and counts tomatoes live from a camera.',
    },
    year: '2026',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'Ultralytics'],
    gallery: [],
    demoLink: '', // The demo link stays hidden while this is empty
  },
  {
    id: {
      title: 'Website Pemesanan Lapangan Futsal',
      type: 'individu',
      problem: 'Pemesanan manual sering membuat jadwal bentrok.',
      work: 'Membangun seluruh aplikasinya dengan Laravel dan MySQL.',
      result: 'Pengguna bisa melihat jadwal dan memesan lapangan. Admin mengelola lapangan, pemesanan, dan pengguna.',
    },
    en: {
      title: 'Futsal Court Booking Website',
      type: 'individual project',
      problem: 'Manual bookings often led to schedule conflicts.',
      work: 'Built the whole application with Laravel and MySQL.',
      result: 'Users can check schedules and book courts. Admins manage courts, bookings, and users.',
    },
    year: '2024',
    technologies: ['Laravel', 'MySQL', 'Bootstrap'],
    image: { src: `${BASE_URL}/Images/futsal/admin/Kelola_Lapangan_Admin.webp`, width: 1366, height: 768 },
    gallery: [
      {
        label: 'Admin',
        images: [
          `${BASE_URL}/Images/futsal/admin/Login.webp`,
          `${BASE_URL}/Images/futsal/admin/Dashboard_Admin.webp`,
          `${BASE_URL}/Images/futsal/admin/Jadwal_Booking_Admin.webp`,
          `${BASE_URL}/Images/futsal/admin/Kelola_Booking_Admin.webp`,
          `${BASE_URL}/Images/futsal/admin/Tambah_Booking_Admin.webp`,
          `${BASE_URL}/Images/futsal/admin/Kelola_Lapangan_Admin.webp`,
          `${BASE_URL}/Images/futsal/admin/Tambah_Lapangan_Admin.webp`,
          `${BASE_URL}/Images/futsal/admin/Kelola_Pengguna_Admin.webp`,
          `${BASE_URL}/Images/futsal/admin/Tambah_Pengguna_Admin.webp`,
        ],
      },
      {
        label: 'User',
        images: [
          `${BASE_URL}/Images/futsal/user/Login.webp`,
          `${BASE_URL}/Images/futsal/user/Dashboard_User.webp`,
          `${BASE_URL}/Images/futsal/user/Lapangan_User.webp`,
          `${BASE_URL}/Images/futsal/user/Pemesanan_Lapangan_User.webp`,
          `${BASE_URL}/Images/futsal/user/Jadwal_User.webp`,
          `${BASE_URL}/Images/futsal/user/Riwayat_Pesanan_User.webp`,
        ],
      },
    ],
    githubLink: 'https://github.com/muhammad-yunus-firdaus/pemesanan_lapangan_futsal',
    demoLink: '', // The demo link stays hidden while this is empty
  },
  {
    id: {
      title: 'Website Manajemen Tugas',
      type: 'individu',
      problem: 'Tugas harian saya tidak teratur dan sulit menentukan prioritasnya.',
      work: 'Membangun seluruh aplikasinya dengan Django dan SQLite.',
      result: 'Tugas, jadwal harian, dan evaluasi mingguan ada di satu tempat, dengan pengingat deadline.',
    },
    en: {
      title: 'Task Management Website',
      type: 'individual project',
      problem: 'My daily tasks were disorganized and hard to prioritize.',
      work: 'Built the whole application with Django and SQLite.',
      result: 'Tasks, daily schedule, and weekly review in one place, with deadline reminders.',
    },
    year: '2025',
    technologies: ['Python', 'Django', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    image: { src: `${BASE_URL}/Images/manajemen-tugas/Dashboard_1.webp`, width: 1366, height: 768 },
    gallery: [
      {
        images: [
          `${BASE_URL}/Images/manajemen-tugas/Login.webp`,
          `${BASE_URL}/Images/manajemen-tugas/Dashboard_1.webp`,
          `${BASE_URL}/Images/manajemen-tugas/Dashboard_2.webp`,
          `${BASE_URL}/Images/manajemen-tugas/Daftar_Tugas.webp`,
          `${BASE_URL}/Images/manajemen-tugas/Detail_Tugas.webp`,
          `${BASE_URL}/Images/manajemen-tugas/Jadwal_hari_ini.webp`,
          `${BASE_URL}/Images/manajemen-tugas/Evaluasi_mingguan.webp`,
          `${BASE_URL}/Images/manajemen-tugas/Kegiatan_acara.webp`,
        ],
      },
    ],
    githubLink: 'https://github.com/muhammad-yunus-firdaus/django-to-do-list',
    demoLink: '', // The demo link stays hidden while this is empty
  },
];

/* ─── Certificates ─── */
export const certificates = [
  // 2026
  {
    image: 'Sertifikat AWS AI Academy - Muhammad Yunus Firdaus.webp',
    title: 'AWS AI Academy',
    year: '2026',
    issuer: 'Dicoding | AWS AI Academy',
  },
  {
    image: 'Belajar Dasar Cloud dan Gen AI di AWS.webp',
    title: 'Belajar Dasar Cloud dan Gen AI di AWS',
    year: '2026',
    issuer: 'Dicoding | AWS AI Academy',
    link: 'https://dicoding.com/certificates/1OP8R8VN1ZQK',
  },
  {
    image: 'Belajar Machine Learning untuk Pemula.webp',
    title: 'Belajar Machine Learning untuk Pemula',
    year: '2026',
    issuer: 'Dicoding | AWS AI Academy',
    link: 'https://dicoding.com/certificates/98XW01OKWXM3',
  },
  {
    image: 'Spec-Driven Development dengan Kiro.webp',
    title: 'Spec-Driven Development dengan Kiro',
    year: '2026',
    issuer: 'Dicoding | AWS AI Academy',
    link: 'https://dicoding.com/certificates/NVP7NLE64ZR0',
  },
  {
    image: 'Memulai Pemrograman dengan Python.webp',
    title: 'Memulai Pemrograman dengan Python',
    year: '2026',
    issuer: 'Dicoding | AWS AI Academy',
    link: 'https://dicoding.com/certificates/72ZDJ35LQZYW',
  },
  // 2025
  {
    image: 'Prompt_Engineering.webp',
    title: 'Prompt Engineering Untuk Software Developer',
    year: '2025',
    issuer: 'Dicoding',
  },
  {
    image: 'Belajar_Dasar_AI.webp',
    title: 'Belajar Dasar AI',
    year: '2025',
    issuer: 'Dicoding',
  },
  {
    image: 'Introduction Back End Development.webp',
    title: 'Introduction Back End Development',
    year: '2025',
    issuer: 'Meta',
  },
  {
    image: 'Programming In Python.webp',
    title: 'Programming In Python',
    year: '2025',
    issuer: 'Meta',
  },
  {
    image: 'Work Smarter With Microsoft Excel.webp',
    title: 'Work Smarter With Microsoft Excel',
    year: '2025',
    issuer: 'Microsoft',
  },
  // 2024
  {
    image: 'Leader_Himatif.webp',
    title: 'Leader MIPS 2024',
    year: '2024',
    issuer: 'HIMATIF',
  },
  {
    image:
      'Panitia_Riding The Waves Of Cyber Space _Muhammad Yunus Firdaus.webp',
    title: 'Riding The Waves Of Cyber Space',
    year: '2024',
    issuer: 'HIMATIF',
  },
  {
    image: 'Panitia Kegiatan Ramadhan.webp',
    title: 'Panitia Kegiatan Ramadhan',
    year: '2024',
    issuer: 'HIMATIF',
  },
  // 2023
  {
    image: 'Sertifikat 7 Dec.webp',
    title: 'Artificial Intelligence',
    year: '2023',
    issuer: 'TrRecPro',
  },
  {
    image: 'E-Certificate Excel.webp',
    title: 'Microsoft Excel Basic',
    year: '2023',
    issuer: 'Coding Studio',
  },
];

