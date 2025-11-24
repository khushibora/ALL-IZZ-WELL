# React Native Frontend Setup Guide

## Current Situation
- You have a **React Web App** in the `Admins/` folder
- You have a **Backend Server** in the `Server/` folder (running on port 4000)
- You want to switch to **React Native** for mobile app development

## Step-by-Step Action Plan

### Option 1: Expo (Recommended for Beginners)
**Best for:** Faster development, easier setup, cross-platform (iOS & Android)

### Option 2: React Native CLI
**Best for:** More control, native modules, production apps

---

## Recommended: Expo Setup

### Step 1: Install Prerequisites
```bash
# Install Node.js (if not already installed)
# Install Expo CLI globally
npm install -g expo-cli

# Or use npx (recommended)
npx create-expo-app@latest
```

### Step 2: Create React Native Project
```bash
# Navigate to your project root
cd "D:\SIH final\ALL-IZZ-WELL"

# Create new React Native app (replace "Mobile" with your preferred name)
npx create-expo-app@latest Mobile --template

# Or if you want to replace the Admins folder:
# Delete or rename Admins folder first, then:
npx create-expo-app@latest Admins --template
```

### Step 3: Install Required Dependencies
```bash
cd Mobile  # or Admins (depending on your choice)

# Navigation
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context

# HTTP Client
npm install axios

# Async Storage (for token storage)
npm install @react-native-async-storage/async-storage

# Environment Variables
npm install react-native-dotenv

# Forms (optional but recommended)
npm install react-hook-form
```

### Step 4: Project Structure
```
Mobile/ (or Admins/)
├── App.js                    # Main entry point
├── app.json                  # Expo configuration
├── package.json
├── babel.config.js
├── .env                      # Environment variables
├── src/
│   ├── screens/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── Dashboard.js
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── services/
│   │   └── api.js           # API service layer
│   ├── context/
│   │   └── AuthContext.js    # Authentication context
│   ├── components/
│   │   └── (reusable components)
│   └── utils/
│       └── constants.js
```

### Step 5: Key Files to Create

#### 1. Environment Configuration (.env)
```
API_BASE_URL=http://localhost:4000
# For Android emulator use: http://10.0.2.2:4000
# For iOS simulator use: http://localhost:4000
# For physical device use: http://YOUR_COMPUTER_IP:4000
```

#### 2. API Service (src/services/api.js)
- Configure axios with base URL
- Add request/response interceptors
- Handle authentication tokens

#### 3. Navigation (src/navigation/AppNavigator.js)
- Set up stack navigator
- Configure routes (Login, Register, Dashboard)
- Add protected routes

#### 4. Auth Context (src/context/AuthContext.js)
- Manage authentication state
- Handle login/logout
- Store tokens in AsyncStorage

#### 5. Screens
- Convert your existing pages to React Native screens
- Use React Native components (View, Text, TextInput, etc.)
- Style with StyleSheet or styled-components

---

## Important Differences: React Web vs React Native

### Components
- ❌ `<div>` → ✅ `<View>`
- ❌ `<p>`, `<span>` → ✅ `<Text>`
- ❌ `<input>` → ✅ `<TextInput>`
- ❌ `<button>` → ✅ `<TouchableOpacity>` or `<Pressable>`
- ❌ `<img>` → ✅ `<Image>`

### Styling
- ❌ CSS files → ✅ StyleSheet API or styled-components
- ❌ Tailwind CSS → ✅ NativeWind (Tailwind for React Native) or StyleSheet

### Routing
- ❌ React Router → ✅ React Navigation

### HTTP Requests
- ✅ Same (axios/fetch works the same)

---

## Next Steps After Setup

1. **Configure API Connection**
   - Set up API base URL
   - Test connection to your backend (port 4000)

2. **Set Up Navigation**
   - Create navigation structure
   - Implement protected routes

3. **Implement Authentication**
   - Login screen
   - Register screen
   - Token management
   - Auto-login on app start

4. **Build Screens**
   - Convert existing pages to React Native screens
   - Add proper styling and UX

5. **Test on Device/Emulator**
   - Android: Use Android Studio emulator
   - iOS: Use Xcode simulator (Mac only)
   - Physical device: Use Expo Go app

---

## Quick Start Commands

```bash
# Start development server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS (Mac only)
npx expo start --ios

# Build for production
eas build
```

---

## Decision Needed

**Choose one:**
1. **Create new "Mobile" folder** (keep Admins for reference)
2. **Replace "Admins" folder** with React Native setup
3. **Rename "Admins" to "Admins-Web"** and create new "Admins" as React Native

Let me know your preference and I'll help you set it up!

