# Assets Folder

This folder must contain exactly these 4 PNG files for the Expo app to work correctly:

## Required Files

```
assets/
 ├─ icon.png              (1024x1024px) - App icon
 ├─ splash.png            (1242x2436px) - Splash screen  
 ├─ adaptive-icon.png     (1024x1024px) - Android adaptive icon
 └─ favicon.png           (192x192px)   - Web favicon
```

## Quick Setup

### Check Current Status
```bash
npm run fix-assets
```

This will:
- Clean up incorrect folder structure
- Check for missing files
- Provide setup instructions

### Generate Placeholder Files

If you have `sharp` installed:
```bash
npm install --save-dev sharp
npm run setup-assets
```

### Use Expo Asset Generator (Recommended)

1. Visit: https://expo.dev/tools/asset-generator/
2. Upload your app icon (square, 1024x1024px recommended)
3. Download the generated assets
4. Place all PNG files in this `assets/` folder

### Use Online Tools

- **AppIcon.co**: https://www.appicon.co/
- **Icon Kitchen**: https://icon.kitchen/
- **Expo Asset Generator**: https://expo.dev/tools/asset-generator/

## File Details

| File | Size | Purpose | Background |
|------|------|---------|------------|
| `icon.png` | 1024x1024px | App icon for iOS/Android | Transparent or colored |
| `splash.png` | 1242x2436px | Launch screen | White (#ffffff) |
| `adaptive-icon.png` | 1024x1024px | Android adaptive icon | Transparent (white background in app.json) |
| `favicon.png` | 192x192px | Web favicon | Transparent or colored |

## Important Notes

- ✅ Files must be actual PNG files (not folders)
- ✅ File names are case-sensitive
- ✅ Files must be directly in `assets/` folder (not in subfolders)
- ✅ Currently configured colors: Primary purple (#6200ee), Background white (#ffffff)

## Troubleshooting

**Error: File not found**
- Run `npm run fix-assets` to check status
- Verify files are in `assets/` folder (not in subfolders)
- Check file names match exactly

**Build errors**
- Clear cache: `expo start -c`
- Verify `app.json` paths are correct: `./assets/filename.png`

## More Help

See `SETUP_ASSETS.md` for detailed setup instructions.

