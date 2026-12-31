/**
 * Makes the small card images in public/thumbs from the full-size ones.
 * The originals are only read. Run again after adding a certificate or changing a card image:
 * node scripts/make-thumbs.js
 */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');

const GROUPS = [
  {
    out: 'profile',
    width: 420,
    maxKB: 25,
    crop: { left: 95, top: 165, width: 420, height: 560 },
    files: ['profile.webp'],
  },
  {
    out: 'projects',
    width: 720,
    maxKB: 35,
    files: [
      'Images/klasifikasi-sepatu/Model_accuracy_2.2.webp',
      'Images/futsal/user/Lapangan_User.webp',
      'Images/manajemen-tugas/Dashboard_1.webp',
    ],
  },
  {
    out: 'certificates',
    width: 480,
    maxKB: 25,
    files: fs.readdirSync(path.join(PUBLIC_DIR, 'certificates')).map((name) => `certificates/${name}`),
  },
];

async function makeThumb(file, { out, width, maxKB, crop }) {
  // Highest quality that fits the size limit
  for (let quality = 85; quality >= 40; quality -= 5) {
    const image = sharp(path.join(PUBLIC_DIR, file));
    if (crop) image.extract(crop);
    const { data, info } = await image
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer({ resolveWithObject: true });
    if (data.length > maxKB * 1024) continue;
    fs.writeFileSync(path.join(PUBLIC_DIR, 'thumbs', out, path.basename(file)), data);
    console.log(`${(data.length / 1024).toFixed(1)} KB  q${quality}  ${info.width}x${info.height}  ${file}`);
    return;
  }
  throw new Error(`${file} does not fit in ${maxKB} KB`);
}

(async () => {
  for (const group of GROUPS) {
    fs.mkdirSync(path.join(PUBLIC_DIR, 'thumbs', group.out), { recursive: true });
    for (const file of group.files) await makeThumb(file, group);
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
