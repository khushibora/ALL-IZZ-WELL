/**
 * Fix Assets Folder Structure
 * 
 * This script:
 * 1. Cleans up incorrect folder structure
 * 2. Checks for required PNG files
 * 3. Provides setup instructions
 */

const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '..', 'assets');
const projectRoot = path.join(__dirname, '..');

console.log('🔧 Fixing Assets Folder Structure...\n');

// Step 1: Clean up incorrect folder structure
console.log('Step 1: Cleaning up folders incorrectly named as files...\n');

const itemsToCheck = [
  'adaptive-icon.png',
  'icons.png',
];

let cleaned = false;

itemsToCheck.forEach(item => {
  const itemPath = path.join(assetsDir, item);
  if (fs.existsSync(itemPath)) {
    const stats = fs.statSync(itemPath);
    if (stats.isDirectory()) {
      console.log(`  ❌ Found folder: ${item}/`);
      console.log(`  🗑️  Removing folder: ${item}/`);
      
      // Check if there are useful files inside
      const contents = fs.readdirSync(itemPath);
      console.log(`     Contents: ${contents.join(', ')}`);
      
      // Remove the folder
      fs.rmSync(itemPath, { recursive: true, force: true });
      console.log(`  ✅ Removed\n`);
      cleaned = true;
    } else {
      console.log(`  ✅ ${item} is a file (correct)\n`);
    }
  }
});

if (!cleaned) {
  console.log('  ✅ No incorrect folders found\n');
}

// Step 2: Ensure assets directory exists
if (!fs.existsSync(assetsDir)) {
  console.log('Step 2: Creating assets directory...');
  fs.mkdirSync(assetsDir, { recursive: true });
  console.log('  ✅ Created assets directory\n');
} else {
  console.log('Step 2: Assets directory exists ✅\n');
}

// Step 3: Check for required files
console.log('Step 3: Checking for required PNG files...\n');

const requiredFiles = [
  { 
    name: 'icon.png', 
    size: '1024x1024px',
    description: 'App icon for iOS and Android',
    required: true
  },
  { 
    name: 'splash.png', 
    size: '1242x2436px',
    description: 'Splash screen image',
    required: true
  },
  { 
    name: 'adaptive-icon.png', 
    size: '1024x1024px',
    description: 'Android adaptive icon foreground',
    required: true
  },
  { 
    name: 'favicon.png', 
    size: '192x192px',
    description: 'Web favicon',
    required: true
  },
];

const existingFiles = [];
const missingFiles = [];

requiredFiles.forEach(file => {
  const filepath = path.join(assetsDir, file.name);
  if (fs.existsSync(filepath)) {
    const stats = fs.statSync(filepath);
    if (stats.isFile()) {
      console.log(`  ✅ ${file.name} - exists (${(stats.size / 1024).toFixed(2)} KB)`);
      existingFiles.push(file);
    } else {
      console.log(`  ❌ ${file.name} - exists but is a directory (should be file)`);
      missingFiles.push(file);
    }
  } else {
    console.log(`  ❌ ${file.name} - missing`);
    missingFiles.push(file);
  }
});

console.log(`\n📊 Summary:`);
console.log(`   ✅ Found: ${existingFiles.length} files`);
console.log(`   ❌ Missing: ${missingFiles.length} files\n`);

if (missingFiles.length === 0) {
  console.log('🎉 All required assets are present!\n');
  console.log('✅ Assets folder structure is correct!\n');
  process.exit(0);
}

// Step 4: Provide setup instructions
console.log('⚠️  Setup Required:');
console.log(`\n   ${missingFiles.length} file(s) need to be created:\n`);

missingFiles.forEach((file, index) => {
  console.log(`   ${index + 1}. ${file.name}`);
  console.log(`      Size: ${file.size}`);
  console.log(`      Purpose: ${file.description}\n`);
});

console.log('\n📝 How to Create Missing Files:\n');

console.log('Option 1: Use Expo Asset Generator (Recommended)');
console.log('   👉 Visit: https://expo.dev/tools/asset-generator/');
console.log('   👉 Upload your app icon');
console.log('   👉 Download generated assets');
console.log('   👉 Place all PNG files in assets/ folder\n');

console.log('Option 2: Use Online Tools');
console.log('   👉 https://www.appicon.co/');
console.log('   👉 https://icon.kitchen/\n');

console.log('Option 3: Install sharp and use script');
console.log('   npm install --save-dev sharp');
console.log('   node scripts/setup-assets.js\n');

console.log('Option 4: Manual Creation');
console.log('   Use image editor (Figma, Photoshop, Canva)');
console.log('   Create files with exact dimensions listed above');
console.log('   Save as PNG format\n');

console.log('📖 See assets/SETUP_ASSETS.md for detailed instructions\n');

// Create a summary file
const summaryPath = path.join(assetsDir, 'ASSETS_STATUS.txt');
const summary = `
Assets Folder Status
Generated: ${new Date().toISOString()}

Existing Files:
${existingFiles.map(f => `  ✅ ${f.name}`).join('\n')}

Missing Files:
${missingFiles.map(f => `  ❌ ${f.name} (${f.size})`).join('\n')}

Next Steps:
1. Create or download missing PNG files
2. Place them directly in the assets/ folder
3. Verify file names match exactly (case-sensitive)
4. Run this script again to verify: node scripts/fix-assets-structure.js

See SETUP_ASSETS.md for detailed instructions.
`;

fs.writeFileSync(summaryPath, summary);
console.log(`📄 Status summary saved to: assets/ASSETS_STATUS.txt\n`);

process.exit(1); // Exit with error code so user knows action is needed

