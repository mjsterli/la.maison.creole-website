const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, '../public/assets/photos');
const outputDir = path.join(__dirname, '../public/assets/photos/thumbs');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.jpg') && f !== 'floor-plan.jpg');

async function generateThumbs() {
  let count = 0;
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const outputFile = file.replace('.jpg', '.webp');
    const outputPath = path.join(outputDir, outputFile);

    await sharp(inputPath)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outputPath);

    count++;
    process.stdout.write(`\r  ${count}/${files.length} — ${outputFile}`);
  }
  console.log(`\nDone. Generated ${count} WebP thumbnails in ${outputDir}`);
}

generateThumbs().catch(err => { console.error(err); process.exit(1); });
