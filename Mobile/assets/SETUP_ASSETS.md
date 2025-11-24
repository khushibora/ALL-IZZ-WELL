# Assets Folder Setup Guide

## Required Files

Your `assets/` folder must contain exactly these 4 PNG files:

```
assets/
 ├─ icon.png              (1024x1024px)
 ├─ splash.png            (1242x2436px)
 ├─ adaptive-icon.png     (1024x1024px)
 └─ favicon.png           (192x192px)
```

## Quick Setup Methods

### Method 1: Using Expo Asset Generator (Recommended)

1. Visit: https://expo.dev/tools/asset-generator/
2. Upload your app icon (square image, preferably 1024x1024px)
3. Download the generated assets
4. Place all PNG files in the `assets/` folder

### Method 2: Using Online Tools

1. **AppIcon.co** - https://www.appicon.co/
   - Upload your icon
   - Generate all sizes
   - Download and place in `assets/` folder

2. **Icon Kitchen** - https://icon.kitchen/
   - Create Android adaptive icons
   - Generate all required sizes

### Method 3: Using Node.js Script

1. Install sharp library:
   ```bash
   cd Mobile
   npm install --save-dev sharp
   ```

2. Run the setup script:
   ```bash
   node scripts/setup-assets.js
   ```

This will generate placeholder PNG files with the correct dimensions.

### Method 4: Manual Creation

If you have an image editor (Photoshop, Figma, Canva, etc.):

1. Create a square icon (1024x1024px) with your app logo
2. Save as `icon.png`
3. Copy to `adaptive-icon.png`
4. Create splash screen (1242x2436px) with your branding
5. Save as `splash.png`
6. Resize icon to 192x192px and save as `favicon.png`

## Current Status

After setup, verify all files exist:
- ✅ icon.png
- ✅ splash.png  
- ✅ adaptive-icon.png
- ✅ favicon.png

## File Specifications

### icon.png
- **Size**: 1024x1024px
- **Format**: PNG with transparency
- **Usage**: App icon for iOS and Android
- **Design**: Square icon, will be rounded automatically by platforms

### splash.png
- **Size**: 1242x2436px (iPhone X) or 2048x2732px (iPad)
- **Format**: PNG
- **Usage**: Launch/splash screen
- **Background**: White (#ffffff) as configured in app.json

### adaptive-icon.png
- **Size**: 1024x1024px
- **Format**: PNG with transparency
- **Usage**: Android adaptive icon foreground
- **Background**: White (#ffffff) as configured in app.json

### favicon.png
- **Size**: 192x192px or 48x48px
- **Format**: PNG
- **Usage**: Web favicon
- **Design**: Square icon

## Troubleshooting

### Files not found errors
- Ensure all 4 PNG files are directly in `assets/` folder
- Check file names match exactly (case-sensitive)
- Verify files are actual PNG format, not renamed folders

### Wrong dimensions
- Use image editor to resize to exact dimensions
- Maintain aspect ratio if possible
- For splash, consider safe area (don't put critical content at edges)

### Build errors
- Clear Expo cache: `expo start -c`
- Verify app.json paths are correct
- Check file permissions

## Next Steps

Once assets are set up:
1. Run `expo start` to verify
2. Test on device/emulator
3. Replace placeholders with actual branded icons when ready

