const fs = require('fs');
const path = require('path');

// Create a minimal valid PNG file using Canvas API or sharp
// Since we want to avoid dependencies, we'll use the simplest approach

const assetsDir = path.join(__dirname, '..', 'assets');

// Ensure assets directory exists
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Minimal valid 1x1 PNG (base64 encoded)
// This is a 1x1 transparent PNG - we'll use this as a base
const minimalPNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

// For actual use, we need proper sized PNGs
// Let's check if sharp is available, otherwise provide instructions
try {
  const sharp = require('sharp');
  
  // Create a function to generate PNG using sharp
  async function createPNGFile(filename, width, height, color = '#6200ee') {
    const filepath = path.join(assetsDir, filename);
    
    // Create a solid color image
    await sharp({
      create: {
        width: width,
        height: height,
        channels: 4,
        background: { r: 98, g: 0, b: 238, alpha: 1 }
      }
    })
    .png()
    .toFile(filepath);
    
    console.log(`✅ Created ${filename} (${width}x${height})`);
  }
  
  // Generate all required PNG files
  async function generateAllAssets() {
    console.log('Generating PNG assets using sharp...\n');
    
    // icon.png - 1024x1024 (purple)
    await createPNGFile('icon.png', 1024, 1024, '#6200ee');
    
    // splash.png - 1242x2436 (white)
    await sharp({
      create: {
        width: 1242,
        height: 2436,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      }
    })
    .png()
    .toFile(path.join(assetsDir, 'splash.png'));
    console.log('✅ Created splash.png (1242x2436)');
    
    // adaptive-icon.png - 1024x1024 (purple)
    await createPNGFile('adaptive-icon.png', 1024, 1024, '#6200ee');
    
    // favicon.png - 192x192 (purple)
    await createPNGFile('favicon.png', 192, 192, '#6200ee');
    
    console.log('\n✅ All assets generated successfully!');
    console.log('Note: These are placeholder images. Replace with your actual app icons.');
  }
  
  generateAllAssets().catch(console.error);
  
} catch (error) {
  // sharp is not installed - provide alternative solution
  console.log('⚠️  Sharp library not found. Installing it or using alternative method...\n');
  
  // Check if pngjs is available
  try {
    const PNG = require('pngjs').PNG;
    
    function createPNG(filename, width, height, r, g, b) {
      const png = new PNG({ width, height });
      
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const idx = (width * y + x) << 2;
          png.data[idx] = r;     // R
          png.data[idx + 1] = g; // G
          png.data[idx + 2] = b; // B
          png.data[idx + 3] = 255; // A
        }
      }
      
      png.pack().pipe(fs.createWriteStream(path.join(assetsDir, filename)));
      console.log(`✅ Created ${filename} (${width}x${height})`);
    }
    
    createPNG('icon.png', 1024, 1024, 98, 0, 238);
    createPNG('splash.png', 1242, 2436, 255, 255, 255);
    createPNG('adaptive-icon.png', 1024, 1024, 98, 0, 238);
    createPNG('favicon.png', 192, 192, 98, 0, 238);
    
  } catch (pngError) {
    // Neither library is available - write instructions
    console.log('❌ Required libraries not found.');
    console.log('\n📦 To generate assets, install one of these:');
    console.log('   npm install --save-dev sharp');
    console.log('   OR');
    console.log('   npm install --save-dev pngjs');
    console.log('\nThen run this script again: node scripts/create-assets.js');
    console.log('\n📝 Alternatively, manually create these files:');
    console.log('   - icon.png (1024x1024px)');
    console.log('   - splash.png (1242x2436px)');
    console.log('   - adaptive-icon.png (1024x1024px)');
    console.log('   - favicon.png (192x192px)');
    console.log('\nYou can use online tools like:');
    console.log('   - https://www.appicon.co/');
    console.log('   - https://icon.kitchen/');
    console.log('   - https://expo.dev/tools/asset-generator/');
  }
}

