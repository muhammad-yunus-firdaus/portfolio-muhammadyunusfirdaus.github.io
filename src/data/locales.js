const locales = {
    id: {
        /* ─── Navbar ─── */
        nav: {
            about: 'Tentang',
            projects: 'Proyek',
            experience: 'Pengalaman',
            skills: 'Keahlian',
            certificates: 'Sertifikat',
        },
        contactMe: 'Hubungi saya',
        otherLanguage: 'EN',
        switchLanguage: 'Switch to English',

        /* ─── Hero ─── */
        greeting: 'Halo, saya',
        student: 'Mahasiswa Teknik Informatika',
        intro: 'Saya suka membuat program yang mempermudah pekerjaan sehari-hari, dari memesan lapangan futsal sampai menghitung tomat lewat kamera.',
        viewProjects: 'Lihat proyek',
        photoAlt: 'Foto Muhammad Yunus Firdaus',

        /* ─── About ─── */
        aboutTitle: 'Tentang saya',
        about: [
            'Saya mengenal komputer dari bagian dalamnya: memasang jaringan saat magang di SMK, lalu memperbaiki laptop dan HP. Dari situ saya penasaran dengan programnya, dan akhirnya kuliah di Teknik Informatika.',
            'Sekarang yang paling saya sukai adalah AI, terutama saat hasilnya bisa langsung dipakai orang.',
        ],
        universityLabel: 'Kampus',
        university: 'Universitas Adhirajasa Reswara Sanjaya',
        majorLabel: 'Jurusan',
        major: 'Teknik Informatika, semester 7',

        /* ─── Projects ─── */
        projectsTitle: 'Proyek',
        technologies: 'Teknologi',
        illustration: 'Ilustrasi',
        illustrationAlt: 'Ilustrasi tomat yang dihitung',
        watchDemo: 'Lihat demo',
        silentVideo: 'Video tanpa suara',
        viewImages: 'Lihat gambar',
        code: 'Kode',

        /* ─── Gallery ─── */
        close: 'Tutup',
        previous: 'Sebelumnya',
        next: 'Berikutnya',
        position: (current, total) => `${current} dari ${total}`,

        /* ─── Experience ─── */
        experienceTitle: 'Pengalaman',
        workTitle: 'Pengalaman kerja',
        orgTitle: 'Organisasi',

        /* ─── Skills ─── */
        skillsTitle: 'Keahlian',

        /* ─── Certificates ─── */
        certificatesTitle: 'Sertifikat',
        certificateFilters: {
            all: 'Semua',
            bootcamp: 'Bootcamp',
            course: 'Kursus',
            seminar: 'Seminar',
            committee: 'Kepanitiaan',
        },
        viewCertificate: 'Lihat sertifikat',
        verifyCertificate: 'Cek di Dicoding',
        showAll: (count) => `Tampilkan semua (${count})`,
        showFewer: 'Tampilkan lebih sedikit',
    },

    en: {
        /* ─── Navbar ─── */
        nav: {
            about: 'About',
            projects: 'Projects',
            experience: 'Experience',
            skills: 'Skills',
            certificates: 'Certificates',
        },
        contactMe: 'Contact me',
        otherLanguage: 'ID',
        switchLanguage: 'Ganti ke Bahasa Indonesia',

        /* ─── Hero ─── */
        greeting: "Hi, I'm",
        student: 'Informatics Engineering student',
        intro: 'I like making programs that take the hassle out of everyday work, from booking a futsal court to counting tomatoes with a camera.',
        viewProjects: 'View projects',
        photoAlt: 'Photo of Muhammad Yunus Firdaus',

        /* ─── About ─── */
        aboutTitle: 'About me',
        about: [
            'I got to know computers from the inside: setting up networks during a vocational school internship, then repairing laptops and phones. That made me curious about the software, and led me to study Informatics Engineering.',
            'What I enjoy most now is AI, especially when people can use the result right away.',
        ],
        universityLabel: 'University',
        university: 'Adhirajasa Reswara Sanjaya University',
        majorLabel: 'Major',
        major: 'Informatics Engineering, semester 7',

        /* ─── Projects ─── */
        projectsTitle: 'Projects',
        technologies: 'Technologies',
        illustration: 'Illustration',
        illustrationAlt: 'Drawing of tomatoes being counted',
        watchDemo: 'Watch the demo',
        silentVideo: 'Video without sound',
        viewImages: 'View images',
        code: 'Code',

        /* ─── Gallery ─── */
        close: 'Close',
        previous: 'Previous',
        next: 'Next',
        position: (current, total) => `${current} of ${total}`,

        /* ─── Experience ─── */
        experienceTitle: 'Experience',
        workTitle: 'Work',
        orgTitle: 'Organizations',

        /* ─── Skills ─── */
        skillsTitle: 'Skills',

        /* ─── Certificates ─── */
        certificatesTitle: 'Certificates',
        certificateFilters: {
            all: 'All',
            bootcamp: 'Bootcamp',
            course: 'Course',
            seminar: 'Seminar',
            committee: 'Committee',
        },
        viewCertificate: 'View certificate',
        verifyCertificate: 'Check on Dicoding',
        showAll: (count) => `Show all (${count})`,
        showFewer: 'Show fewer',
    },
};

export default locales;
