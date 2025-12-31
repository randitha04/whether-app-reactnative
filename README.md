# Weather App - Setup Guide

A React Native weather application built with Expo that displays real-time weather information for Sri Lankan cities.

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **Expo Go app** installed on your phone:
  - [Android - Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
  - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

## 🚀 Installation Steps

### Step 1: Extract the ZIP File
1. Download the `weather-app.zip` file
2. Right-click on the ZIP file
3. Select **"Extract All"** or **"Extract Here"**
4. Navigate into the extracted `weather-app` folder

### Step 2: Open in VS Code (Optional)
1. Right-click inside the `weather-app` folder
2. Select **"Open with Code"** (if you have VS Code installed)
   - OR open VS Code and drag the folder into it

### Step 3: Install Dependencies
1. Open Terminal/PowerShell in the project folder:
   - In VS Code: Press `` Ctrl + ` `` (backtick)
   - Or right-click in folder → **"Open in Terminal"**

2. Run the installation command:
   ```bash
   npm install
   ```
   
   Wait for installation to complete (may take 1-2 minutes)

### Step 4: Start the Development Server
Run the following command:
```bash
npx expo start --tunnel --clear
```

**What this does:**
- Starts the Expo development server
- Uses tunnel mode (works across different networks)
- Clears the cache for a fresh start

### Step 5: Run on Your Phone (Expo Go)
1. **Wait** for the QR code to appear in the terminal
2. **Open Expo Go app** on your phone
3. **Scan the QR code**:
   - **Android**: Use the "Scan QR Code" button in Expo Go
   - **iOS**: Use your Camera app, then tap the notification

4. The app will download and run automatically

## 🌐 Run in Web Browser (Alternative)
If you want to test in a web browser instead:
```bash
npm run web
```
Then open http://localhost:8081 in your browser

## 📱 Features
- Select from multiple Sri Lankan cities (Colombo, Kandy, Galle, Jaffna, Trincomalee)
- Real-time weather data from Open-Meteo API
- Temperature, wind speed, sunrise/sunset times
- Weather condition icons and descriptions

## 🛠️ Troubleshooting

### Issue: "Failed to download remote update"
**Solution:**
1. Stop the server (Ctrl+C)
2. Delete `node_modules` folder
3. Run: `npm install`
4. Run: `npx expo start --tunnel --clear`

### Issue: QR code doesn't work
**Solution:**
- Make sure you have the latest version of Expo Go
- Try using tunnel mode: `npx expo start --tunnel`
- Or run in web browser: `npm run web`

### Issue: "Network response timed out"
**Solution:**
- Check your internet connection
- Ensure firewall isn't blocking Node.js
- Try tunnel mode: `npx expo start --tunnel`

### Issue: "Unable to resolve module"
**Solution:**
```bash
rm -rf node_modules
npm install
npx expo start --clear
```

## 📂 Project Structure
```
weather-app/
├── App.tsx              # Main app component
├── index.ts             # Entry point
├── app.json             # Expo configuration
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
├── assets/              # Images and icons
└── utils/
    └── constants.ts     # City coordinates and weather data
```

## 🔧 Available Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm start` | Start development server |
| `npx expo start --tunnel` | Start with tunnel mode |
| `npm run web` | Run in web browser |
| `npm run android` | Run on Android emulator |
| `npm run ios` | Run on iOS simulator (Mac only) |

## 📦 Technologies Used
- **React Native 0.81.5**
- **Expo SDK 54**
- **React 19.1.0**
- **TypeScript 5.9.2**
- **Axios** - HTTP requests
- **Open-Meteo API** - Weather data

## 📸 How to Use the App
1. Launch the app in Expo Go
2. Select a city from the dropdown picker
3. View current weather conditions:
   - Temperature (°C)
   - Wind speed (km/h)
   - Sunrise/Sunset times
   - Weather description with icon

## 🌍 Supported Cities
- Colombo
- Kandy
- Galle
- Jaffna
- Trincomalee

## 🆘 Need Help?
If you encounter any issues:
1. Check the Troubleshooting section above
2. Make sure all prerequisites are installed
3. Ensure you have a stable internet connection
4. Try clearing cache: `npx expo start --clear`

## 📝 Notes
- The app fetches real-time weather data from Open-Meteo API
- No API key required - the service is free
- Internet connection required to fetch weather data
- Expo Go must be on the same network OR use tunnel mode

---

**Happy Weather Checking! ☀️🌧️**
