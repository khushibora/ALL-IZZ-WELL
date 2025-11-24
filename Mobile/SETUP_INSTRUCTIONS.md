# Setup Instructions

## Step 1: Install Dependencies

Navigate to the Mobile folder and install dependencies:

```bash
cd Mobile
npm install
```

## Step 2: Create Environment File

Create a `.env` file in the `Mobile/` folder with the following content:

```
API_BASE_URL=http://localhost:4000
```

**Important:** Update the URL based on your testing environment:
- **Android Emulator**: `http://10.0.2.2:4000`
- **iOS Simulator**: `http://localhost:4000`
- **Physical Device**: `http://YOUR_COMPUTER_IP:4000` (find your IP with `ipconfig` on Windows or `ifconfig` on Mac/Linux)

## Step 3: Start Your Backend Server

Make sure your backend server is running:

```bash
cd Server
npm install  # if not already done
npm run dev  # or npm start
```

The server should be running on port 4000.

## Step 4: Start the React Native App

```bash
# From the Mobile folder
npm start
# or
npx expo start
```

Then:
- Press `a` for Android
- Press `i` for iOS
- Scan QR code with Expo Go app on your physical device

## Step 5: Test the App

1. Open the app
2. You should see the Login screen
3. Try registering a new account or logging in
4. After successful login, you'll see the Dashboard

## Troubleshooting

### Issue: Can't connect to backend
- Check that backend server is running
- Verify API_BASE_URL in `.env` is correct
- For physical device, ensure phone and computer are on same network
- Check firewall settings

### Issue: Module not found errors
- Run `npm install` again
- Clear cache: `expo start -c`
- Delete `node_modules` and reinstall

### Issue: Babel/Dotenv errors
- Make sure `babel.config.js` is properly configured
- Check that `react-native-dotenv` is installed

## Next Steps

1. Test authentication flow
2. Customize the UI/styling
3. Add more screens as needed
4. Implement additional features

