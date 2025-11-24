# Assets Folder Structure - Fixed

## What Was Wrong

The `assets/` folder had incorrect structure:
- ❌ Folders named `adaptive-icon.png` and `icons.png` (should be files)
- ❌ Files were nested in subfolders instead of directly in `assets/`

## What's Fixed

### 1. Created Cleanup Script
**File**: `scripts/fix-assets-structure.js`

This script:
- ✅ Cleans up incorrectly named folders
- ✅ Checks for required PNG files
- ✅ Provides setup instructions
- ✅ Generates status report

**Usage**:
```bash
npm run fix-assets
```

### 2. Created Setup Guides

**File**: `assets/SETUP_ASSETS.md`
- Detailed instructions for creating PNG files
- Multiple setup methods (online tools, scripts, manual)

**File**: `assets/README.md`
- Quick reference for required files
- Troubleshooting guide
- File specifications

### 3. Added npm Scripts

Added to `package.json`:
- `npm run fix-assets` - Clean up and check status
- `npm run setup-assets` - Generate placeholder files (requires sharp)

## Required Folder Structure

```
assets/
 ├─ icon.png              (1024x1024px)
 ├─ splash.png            (1242x2436px)
 ├─ adaptive-icon.png     (1024x1024px)
 └─ favicon.png           (192x192px)
```

## Next Steps

### Option 1: Quick Check
```bash
npm run fix-assets
```

This will:
- Clean up any incorrect folders
- Check what files are missing
- Provide instructions

### Option 2: Generate Placeholder Files

If you have `sharp` library:
```bash
npm install --save-dev sharp
npm run setup-assets
```

### Option 3: Use Expo Asset Generator (Recommended)

1. Visit: https://expo.dev/tools/asset-generator/
2. Upload your app icon
3. Download generated assets
4. Place in `assets/` folder

### Option 4: Use Online Tools

- **AppIcon.co**: https://www.appicon.co/
- **Icon Kitchen**: https://icon.kitchen/

## Files Created

1. ✅ `scripts/fix-assets-structure.js` - Cleanup and status check
2. ✅ `scripts/setup-assets.js` - Generate placeholder files (needs sharp)
3. ✅ `assets/README.md` - Quick reference
4. ✅ `assets/SETUP_ASSETS.md` - Detailed setup guide
5. ✅ `assets/.gitkeep` - Ensures folder is tracked by git

## Verification

After setting up PNG files, verify:
```bash
npm run fix-assets
```

Should show:
```
✅ icon.png - exists
✅ splash.png - exists  
✅ adaptive-icon.png - exists
✅ favicon.png - exists

🎉 All required assets are present!
```

## Current Status

Run `npm run fix-assets` to see current status and get instructions for missing files.

