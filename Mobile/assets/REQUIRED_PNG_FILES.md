# Required PNG Files for Expo App

> **Quick Setup**: See `README.md` and `SETUP_ASSETS.md` for setup instructions.
> 
> **Check Status**: Run `npm run fix-assets` to verify your assets folder structure.

Your `app.json` configuration requires the following PNG image files to be placed in the `assets` folder:

## Required Files

1. **icon.png**
   - Size: 1024x1024px (recommended)
   - Usage: App icon for iOS and Android
   - Location: `./assets/icon.png`

2. **splash.png**
   - Size: 1242x2436px (recommended for iPhone) or 2048x2732px
   - Usage: Splash screen shown when app launches
   - Location: `./assets/splash.png`

3. **adaptive-icon.png**
   - Size: 1024x1024px (recommended)
   - Usage: Android adaptive icon foreground
   - Location: `./assets/adaptive-icon.png`

4. **favicon.png**
   - Size: 48x48px or 192x192px (recommended)
   - Usage: Web favicon
   - Location: `./assets/favicon.png`

## How to Generate These Files

### Option 1: Using Expo Tools
```bash
npx expo install @expo/image-utils
```
Or use the [Expo Asset Generator](https://www.expo.dev/tools/asset-generator/)

### Option 2: Online Tools
- [AppIcon.co](https://www.appicon.co/) - Generate all app icons from one image
- [Expo Icon Generator](https://docs.expo.dev/guides/app-icons/)
- [Icon Generator](https://icon.kitchen/) - Free icon generator

### Option 3: Design Tools
- Figma - Export as PNG
- Adobe Photoshop/Illustrator
- Canva - Create and export

### Option 4: Manual Creation
1. Create a 1024x1024px square image with your app logo
2. Save as `icon.png`
3. Create a larger image (1242x2436px) with your app branding for splash screen
4. Save as `splash.png`
5. For `adaptive-icon.png`, use the same as `icon.png` or create an Android-specific version
6. For `favicon.png`, create a 48x48px or 192x192px version

## Quick Setup

1. Find or create a logo/image for "All Izz Well"
2. Use one of the tools above to generate all required sizes
3. Place all PNG files in the `Mobile/assets/` folder
4. Ensure file names match exactly: `icon.png`, `splash.png`, `adaptive-icon.png`, `favicon.png`

## Notes

- All images should be PNG format with transparent backgrounds (where applicable)
- For best results, use high-resolution source images
- Keep file sizes reasonable (under 1MB each if possible)
- The app will not run properly until these files are present

