const locales = {
    id: {
        /* ─── Navbar ─── */
        navLabels: {
            about: 'Tentang',
            experience: 'Pengalaman',
            skills: 'Keahlian',
            certificates: 'Sertifikat',
            projects: 'Proyek',
            contact: 'Kontak',
        },
        switchLanguage: 'English',

        /* ─── Hero ─── */
        heroIntro:
            'Mahasiswa Teknik Informatika. Saya membangun sistem AI, model machine learning, dan aplikasi web.',
        heroLookingFor: 'Mencari magang dan posisi junior.',
        heroViewProjects: 'Lihat proyek',
        heroDownloadCv: 'Unduh CV',
        heroSendEmail: 'Kirim email',

        /* ─── Shoe classification test ─── */
        shoeTest: {
            title: 'Hasil uji model klasifikasi sepatu',
            actual: 'Asli',
            legendCorrect: 'Tebakan benar',
            legendWrong: 'Tebakan salah',
            cellLabel: (actual, predicted, count) =>
                `Sepatu asli ${actual}, tebakan model ${predicted}: ${count} gambar`,
            summary: (correct, total, percent) =>
                `${correct} dari ${total} gambar uji ditebak benar, akurasi ${percent}%.`,
            correct: (count, total, label) => `${count} dari ${total} ${label} ditebak benar.`,
            wrong: (count, actual, predicted) =>
                count === 0
                    ? `Tidak ada ${actual} yang ditebak sebagai ${predicted}.`
                    : `${count} ${actual} salah ditebak sebagai ${predicted}.`,
            howToRead: 'Baris: sepatu asli. Kolom: tebakan model. Tekan kotak untuk melihat artinya.',
            note: 'Proyek kelompok, MobileNet. Bagian saya: menguji model.',
        },

        /* ─── About ─── */
        aboutTitle: 'Tentang Saya',
        aboutSubtitle: 'Saya Seorang',
        aboutHighlight: 'Mahasiswa',
        aboutSuffix: 'Teknik Informatika',
        aboutLabels: {
            name: 'Nama',
            faculty: 'Fakultas',
            university: 'Universitas',
            major: 'Jurusan',
        },

        /* ─── Experience ─── */
        experienceTitle: 'Pengalaman',
        workExpLabel: 'Pengalaman Kerja',
        orgExpLabel: 'Organisasi & Kepanitiaan',
        viewLaptopGallery: 'Dokumentasi Laptop',
        viewPhoneGallery: 'Dokumentasi HP',

        /* ─── Skills ─── */
        skillsTitle: 'Keahlian Saya',

        /* ─── Certificates ─── */
        certificatesTitle: 'Sertifikat',
        openCertificate: (title) => `Lihat gambar sertifikat ${title}`,
        verifyCertificate: 'Verifikasi',
        showAllCertificates: (count) => `Tampilkan semua (${count})`,

        /* ─── Projects ─── */
        projectsTitle: 'Proyek Saya',
        projectLabels: {
            problem: 'Masalah',
            work: 'Yang saya kerjakan',
            technologies: 'Teknologi',
        },
        viewImages: (count, title) => `Lihat ${count} gambar ${title}`,
        projectCode: 'Kode di GitHub',
        projectDemo: 'Coba demo',
        viewMore: 'Lihat Lainnya di GitHub',

        /* ─── Gallery ─── */
        gallery: {
            close: 'Tutup',
            previous: 'Sebelumnya',
            next: 'Berikutnya',
            position: (current, total) => `${current} dari ${total}`,
            imageAlt: (name, number) => `${name}, gambar ${number}`,
        },

        /* ─── Contact ─── */
        contactTitle: 'Hubungi Saya',
        contactDescription:
            'Tertarik untuk berkolaborasi atau sekadar menyapa? Hubungi saya melalui salah satu platform berikut.',

        /* ─── Footer ─── */
        footerCopyright: 'Muhammad Yunus Firdaus.',

        /* ─── Bio ─── */
        bioShort:
            'Saya adalah individu yang teliti dan bermotivasi tinggi dalam bekerja dengan pengalaman sebagai IT Support serta Teknisi Hardware dalam pemeliharaan perangkat dan infrastruktur jaringan. Memiliki minat yang mendalam dalam pengembangan teknologi web, cloud computing, machine learning, serta artificial intelligence (AI) untuk terus berkembang di industri teknologi modern.',
        bioLong:
            'Didukung keahlian dalam membangun aplikasi web fungsional serta kemampuan memanfaatkan teknologi AI untuk meningkatkan efisiensi kerja, saya siap memberikan kontribusi yang inovatif dan efektif bagi perusahaan, baik secara tim maupun individu.',
    },

    en: {
        /* ─── Navbar ─── */
        navLabels: {
            about: 'About',
            experience: 'Experience',
            skills: 'Skills',
            certificates: 'Certificates',
            projects: 'Projects',
            contact: 'Contact',
        },
        switchLanguage: 'Indonesia',

        /* ─── Hero ─── */
        heroIntro:
            'Informatics Engineering student. I build AI systems, machine learning models, and web applications.',
        heroLookingFor: 'Looking for internships and junior roles.',
        heroViewProjects: 'View projects',
        heroDownloadCv: 'Download CV',
        heroSendEmail: 'Send email',

        /* ─── Shoe classification test ─── */
        shoeTest: {
            title: 'Test results of the shoe classification model',
            actual: 'Actual',
            legendCorrect: 'Correct',
            legendWrong: 'Wrong',
            cellLabel: (actual, predicted, count) =>
                `Actual shoe ${actual}, model prediction ${predicted}: ${count} ${count === 1 ? 'image' : 'images'}`,
            summary: (correct, total, percent) =>
                `${correct} of ${total} test images were predicted correctly, ${percent}% accuracy.`,
            correct: (count, total, label) => `${count} of ${total} ${label} were predicted correctly.`,
            wrong: (count, actual, predicted) =>
                count === 0
                    ? `No ${actual} were predicted as ${predicted}.`
                    : `${count} ${actual} ${count === 1 ? 'was' : 'were'} wrongly predicted as ${predicted}.`,
            howToRead: 'Rows: actual shoe. Columns: model prediction. Tap a cell to see what it means.',
            note: 'Group project, MobileNet. My part: testing the model.',
        },

        /* ─── About ─── */
        aboutTitle: 'About Me',
        aboutSubtitle: "I'm a",
        aboutHighlight: 'Student',
        aboutSuffix: 'of Informatics Engineering',
        aboutLabels: {
            name: 'Name',
            faculty: 'Faculty',
            university: 'University',
            major: 'Major',
        },

        /* ─── Experience ─── */
        experienceTitle: 'Experience',
        workExpLabel: 'Work Experience',
        orgExpLabel: 'Organization & Committee',
        viewLaptopGallery: 'Laptop Docs',
        viewPhoneGallery: 'Phone Docs',

        /* ─── Skills ─── */
        skillsTitle: 'My Skills',

        /* ─── Certificates ─── */
        certificatesTitle: 'Certificates',
        openCertificate: (title) => `View certificate image: ${title}`,
        verifyCertificate: 'Verify',
        showAllCertificates: (count) => `Show all (${count})`,

        /* ─── Projects ─── */
        projectsTitle: 'My Projects',
        projectLabels: {
            problem: 'Problem',
            work: 'What I did',
            technologies: 'Technologies',
        },
        viewImages: (count, title) => `View ${count} images of ${title}`,
        projectCode: 'Code on GitHub',
        projectDemo: 'Try the demo',
        viewMore: 'View More on GitHub',

        /* ─── Gallery ─── */
        gallery: {
            close: 'Close',
            previous: 'Previous',
            next: 'Next',
            position: (current, total) => `${current} of ${total}`,
            imageAlt: (name, number) => `${name}, image ${number}`,
        },

        /* ─── Contact ─── */
        contactTitle: 'Contact Me',
        contactDescription:
            'Interested in collaborating or just want to say hello? Reach out through any of the platforms below.',

        /* ─── Footer ─── */
        footerCopyright: 'Muhammad Yunus Firdaus.',

        /* ─── Bio ─── */
        bioShort:
            'I am a detail-oriented and highly motivated individual in my work, with experience as an IT Support Specialist and Hardware Technician in device maintenance and network infrastructure. I have a deep interest in web development, cloud computing, machine learning, and artificial intelligence (AI) to continuously grow in the modern technology industry.',
        bioLong:
            'Equipped with skills in building functional web applications and leveraging AI technologies to improve efficiency, I am ready to make an innovative and effective contribution to the company, both in a team and individually.',
    },
};

export default locales;
