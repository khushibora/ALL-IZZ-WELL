# All Izz Well - Mobile App

React Native mobile application built with Expo for the All Izz Well project.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (installed globally or via npx)
- For iOS: Xcode (Mac only)
- For Android: Android Studio

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update `API_BASE_URL` with your backend server URL
   - For Android emulator: `http://10.0.2.2:4000`
   - For iOS simulator: `http://localhost:4000`
   - For physical device: `http://YOUR_COMPUTER_IP:4000`

## Running the App

### Start the development server:
```bash
npm start
# or
expo start
```

### Run on specific platform:
```bash
# Android
npm run android
# or
expo start --android

# iOS (Mac only)
npm run ios
# or
expo start --ios

# Web
npm run web
# or
expo start --web
```

## Project Structure

```
Mobile/
├── App.js                 # Main entry point
├── app.json               # Expo configuration
├── babel.config.js        # Babel configuration
├── package.json           # Dependencies
├── .env                   # Environment variables
├── src/
│   ├── screens/          # Screen components
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── Dashboard.js
│   ├── navigation/       # Navigation setup
│   │   └── AppNavigator.js
│   ├── context/          # Context providers
│   │   └── AuthContext.js
│   └── services/         # API services
│       └── api.js
```

## Features

- ✅ User Authentication (Login/Register)
- ✅ Protected Routes
- ✅ API Integration
- ✅ Token Management
- ✅ Dashboard Screen

## Backend API Endpoints

The app connects to your backend server running on port 4000:

- `POST /api/v1/auth/admin/login` - Admin login
- `POST /api/v1/auth/admin/register` - Admin registration
- `POST /api/v1/auth/admin/logout` - Admin logout
- `GET /api/v1/dashboards` - Get dashboard data

## Notes

- The backend currently uses cookies for authentication, but the mobile app uses token-based auth
- You may need to modify the backend to return tokens in the response body for mobile clients
- Update the `.env` file with the correct API URL for your development environment

## Troubleshooting

### Connection Issues
- Make sure your backend server is running
- Check that the API_BASE_URL in `.env` is correct
- For physical devices, ensure your phone and computer are on the same network

### Build Issues
- Clear cache: `expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

