const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const assetsDir = path.join(__dirname, '..', 'assets');

console.log('🧹 Cleaning up assets folder...\n');

// Clean up incorrect folder structure
const itemsToRemove = [
  path.join(assetsDir, 'adaptive-icon.png'), // This is a folder, not a file
  path.join(assetsDir, 'icons.png'), // This is a folder, not a file
];

itemsToRemove.forEach(item => {
  if (fs.existsSync(item)) {
    const stats = fs.statSync(item);
    if (stats.isDirectory()) {
      console.log(`Removing folder: ${path.basename(item)}`);
      fs.rmSync(item, { recursive: true, force: true });
    }
  }
});

// Ensure assets directory exists
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

console.log('\n📦 Checking for required PNG files...\n');

const requiredFiles = [
  { name: 'icon.png', width: 1024, height: 1024, description: 'App icon for iOS and Android' },
  { name: 'splash.png', width: 1242, height: 2436, description: 'Splash screen image' },
  { name: 'adaptive-icon.png', width: 1024, height: 1024, description: 'Android adaptive icon' },
  { name: 'favicon.png', width: 192, height: 192, description: 'Web favicon' },
];

const missingFiles = [];

requiredFiles.forEach(file => {
  const filepath = path.join(assetsDir, file.name);
  if (fs.existsSync(filepath)) {
    console.log(`✅ ${file.name} - exists`);
  } else {
    console.log(`❌ ${file.name} - missing`);
    missingFiles.push(file);
  }
});

if (missingFiles.length === 0) {
  console.log('\n✅ All required assets are present!');
  process.exit(0);
}

console.log(`\n⚠️  ${missingFiles.length} file(s) are missing.\n`);

// Try to install sharp for PNG generation
console.log('📦 Attempting to generate missing files...\n');

try {
  // Check if sharp is installed
  require.resolve('sharp');
  
  const sharp = require('sharp');
  
  console.log('Using sharp to generate PNG files...\n');
  
  // Generate missing files
  missingFiles.forEach(async (file) => {
    try {
      const isSplash = file.name === 'splash.png';
      const bgColor = isSplash 
        ? { r: 255, g: 255, b: 255, alpha: 1 } // White for splash
        : { r: 98, g: 0, b: 238, alpha: 1 };  // Purple (#6200ee) for icons
      
      await sharp({
        create: {
          width: file.width,
          height: file.height,
          channels: 4,
          background: bgColor
        }
      })
      .png()
      .toFile(path.join(assetsDir, file.name));
      
      console.log(`✅ Generated ${file.name} (${file.width}x${file.height})`);
    } catch (error) {
      console.error(`❌ Failed to generate ${file.name}:`, error.message);
    }
  });
  
} catch (error) {
  console.log('⚠️  Sharp library not installed.\n');
  console.log('📝 Options to create missing files:\n');
  console.log('Option 1: Install sharp and run this script again');
  console.log('   npm install --save-dev sharp\n');
  console.log('Option 2: Use Expo Asset Generator');
  console.log('   Visit: https://expo.dev/tools/asset-generator/\n');
  console.log('Option 3: Use online tools');
  console.log('   - https://www.appicon.co/');
  console.log('   - https://icon.kitchen/\n');
  console.log('Missing files:');
  missingFiles.forEach(file => {
    console.log(`   - ${file.name} (${file.width}x${file.height}px) - ${file.description}`);
  });
}

