const fs = require('fs');
const path = require('path');

// Function to create a simple PNG file (minimal valid PNG)
// This creates a solid color PNG with specified dimensions
function createPNG(width, height, color = [98, 0, 238]) { // Default: #6200ee purple
  // PNG signature
  const pngSignature = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  
  // For a simple solid color PNG, we'll create a minimal valid PNG structure
  // This is a simplified approach - in production, use a proper PNG library
  
  // IHDR chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // bit depth
  ihdrData[9] = 2; // color type (RGB)
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace
  
  const ihdrCRC = crc32(Buffer.concat([Buffer.from('IHDR'), ihdrData]));
  const ihdrChunk = Buffer.concat([
    Buffer.alloc(4, 0), Buffer.from([0, 0, 0, 13]), // length
    Buffer.from('IHDR'),
    ihdrData,
    Buffer.alloc(4), // CRC placeholder
  ]);
  writeUInt32BE(ihdrChunk, ihdrCRC, ihdrChunk.length - 4);
  writeUInt32BE(ihdrChunk, 13, 0);
  
  // IDAT chunk - simple solid color data
  const bytesPerRow = width * 3 + 1;
  const imageData = Buffer.alloc(height * bytesPerRow);
  for (let y = 0; y < height; y++) {
    const rowStart = y * bytesPerRow;
    imageData[rowStart] = 0; // filter type (none)
    for (let x = 0; x < width; x++) {
      const pixelStart = rowStart + 1 + x * 3;
      imageData[pixelStart] = color[0];     // R
      imageData[pixelStart + 1] = color[1]; // G
      imageData[pixelStart + 2] = color[2]; // B
    }
  }
  
  // Compress the image data (simplified - use zlib in production)
  const zlib = require('zlib');
  const compressedData = zlib.deflateSync(imageData);
  
  const idatCRC = crc32(Buffer.concat([Buffer.from('IDAT'), compressedData]));
  const idatChunk = Buffer.concat([
    Buffer.alloc(4), // length placeholder
    Buffer.from('IDAT'),
    compressedData,
    Buffer.alloc(4), // CRC placeholder
  ]);
  writeUInt32BE(idatChunk, idatCRC, idatChunk.length - 4);
  writeUInt32BE(idatChunk, compressedData.length, 0);
  
  // IEND chunk
  const iendCRC = crc32(Buffer.from('IEND'));
  const iendChunk = Buffer.concat([
    Buffer.from([0, 0, 0, 0]), // length
    Buffer.from('IEND'),
    Buffer.alloc(4), // CRC placeholder
  ]);
  writeUInt32BE(iendChunk, iendCRC, iendChunk.length - 4);
  
  return Buffer.concat([pngSignature, ihdrChunk, idatChunk, iendChunk]);
}

function crc32(buffer) {
  let crc = 0xFFFFFFFF;
  const table = [];
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c;
  }
  
  for (let i = 0; i < buffer.length; i++) {
    crc = table[(crc ^ buffer[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function writeUInt32BE(buffer, value, offset) {
  buffer[offset] = (value >>> 24) & 0xFF;
  buffer[offset + 1] = (value >>> 16) & 0xFF;
  buffer[offset + 2] = (value >>> 8) & 0xFF;
  buffer[offset + 3] = value & 0xFF;
}

// Create assets directory if it doesn't exist
const assetsDir = path.join(__dirname, '..', 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

// Generate icon.png (1024x1024) - Purple with white "AIW" text (simplified)
console.log('Generating icon.png (1024x1024)...');
const iconPNG = createPNG(1024, 1024, [98, 0, 238]); // Purple background
fs.writeFileSync(path.join(assetsDir, 'icon.png'), iconPNG);

// Generate splash.png (1242x2436 for iPhone X) - White with purple logo
console.log('Generating splash.png (1242x2436)...');
const splashPNG = createPNG(1242, 2436, [255, 255, 255]); // White background
fs.writeFileSync(path.join(assetsDir, 'splash.png'), splashPNG);

// Generate adaptive-icon.png (1024x1024) - Purple icon for Android
console.log('Generating adaptive-icon.png (1024x1024)...');
const adaptiveIconPNG = createPNG(1024, 1024, [98, 0, 238]); // Purple background
fs.writeFileSync(path.join(assetsDir, 'adaptive-icon.png'), adaptiveIconPNG);

// Generate favicon.png (192x192) - Purple icon for web
console.log('Generating favicon.png (192x192)...');
const faviconPNG = createPNG(192, 192, [98, 0, 238]); // Purple background
fs.writeFileSync(path.join(assetsDir, 'favicon.png'), faviconPNG);

console.log('✅ All asset files generated successfully!');
console.log('\nNote: These are placeholder images with solid colors.');
console.log('Replace them with your actual app icons and splash screens.');

