const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PHOTOS_DIR = '/home/nebounet/blog/Photos';
const P_DIR = path.join(PHOTOS_DIR, 'pinterest');
const UPLOAD_DIR = path.join(PHOTOS_DIR, 'upload');

const QUALITY = 75;

async function transformPinterestFolder() {
  console.log('🚀 Transform Photos/pinterest to WebP (no resize, no AI)');

  if (!fs.existsSync(P_DIR)) {
    console.error(`❌ Input directory not found: ${P_DIR}`);
    process.exit(1);
  }

  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }

  const files = fs.readdirSync(P_DIR).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
  
  if (files.length === 0) {
    console.log('✅ No images to transform');
    return;
  }

  console.log(`\nProcessing ${files.length} images from Photos/pinterest/...`);

  for (const file of files) {
    const inputPath = path.join(P_DIR, file);
    const name = path.parse(file).name;
    const outputPath = path.join(UPLOAD_DIR, `${name}.webp`);

    try {
      await sharp(inputPath)
        .rotate() // Materialize EXIF rotation
        .webp({ quality: QUALITY })
        .toFile(outputPath);

      const stats = fs.statSync(outputPath);
      console.log(`  ✅ ${file} → ${name}.webp (${(stats.size / 1024).toFixed(1)} KB)`);
    } catch (err) {
      console.error(`  ❌ ${file}: ${err.message}`);
    }
  }

  console.log('\n✅ All images transformed to WebP');
}

transformPinterestFolder().catch(console.error);