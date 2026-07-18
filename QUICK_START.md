# 🚀 Quick Start Guide - Punjab College LMS

This guide will help you get the Punjab College LMS app running on your machine in minutes.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
- ✅ **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- ✅ **npm** or **yarn** (comes with Node.js)
- ✅ **React Native CLI** - Install with: `npm install -g react-native-cli`
- ✅ **Git** - [Download](https://git-scm.com/)

### For Android Development
- ✅ **Android Studio** - [Download](https://developer.android.com/studio)
- ✅ **Java Development Kit (JDK 11)** - [Download](https://www.oracle.com/java/technologies/downloads/)
- ✅ **Android SDK** (Install via Android Studio)
- ✅ **Android Emulator** or physical Android device

### For iOS Development (macOS only)
- ✅ **Xcode** (from Mac App Store)
- ✅ **CocoaPods** - Install with: `sudo gem install cocoapods`
- ✅ **iOS Simulator** (comes with Xcode)

## 🛠️ Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
```

### Step 2: Install Dependencies
```bash
npm install
```

or if you prefer yarn:
```bash
yarn install
```

### Step 3: Install iOS Dependencies (macOS only)
```bash
cd ios
pod install
cd ..
```

### Step 4: Environment Setup

#### Android Setup
1. Open Android Studio
2. Go to **Tools → AVD Manager**
3. Create a new Virtual Device (recommended: Pixel 5 with Android 11+)
4. Start the emulator

#### iOS Setup (macOS only)
No additional setup needed if Xcode is installed.

## ▶️ Running the App

### Start Metro Bundler
In a terminal, run:
```bash
npm start
```

or

```bash
npx react-native start
```

### Run on Android
In a new terminal window:
```bash
npm run android
```

or

```bash
npx react-native run-android
```

### Run on iOS (macOS only)
In a new terminal window:
```bash
npm run ios
```

or

```bash
npx react-native run-ios
```

## 🎯 Testing the App

### Demo Credentials
Use these credentials to login:

**Student Account:**
- Email: `student@pgc.edu.pk`
- Password: `demo123`

**Teacher Account:**
- Email: `teacher@pgc.edu.pk`
- Password: `demo123`

**Admin Account:**
- Email: `admin@pgc.edu.pk`
- Password: `demo123`

## 🧪 Available Screens

Once logged in as a student, you can access:

1. **Dashboard** - Overview of attendance, CGPA, courses
2. **Courses** - Browse enrolled courses
3. **Assignments** - View and track assignments
4. **Attendance** - Monitor attendance records
5. **Results** - View examination results
6. **Notices** - College announcements
7. **Events** - Browse upcoming events
8. **Timetable** - Weekly class schedule
9. **Profile** - Personal information
10. **Settings** - App preferences

## 🔧 Troubleshooting

### Common Issues

#### Issue: "Metro Bundler not starting"
**Solution:**
```bash
npx react-native start --reset-cache
```

#### Issue: "Android build fails"
**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

#### Issue: "iOS build fails" (macOS)
**Solution:**
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

#### Issue: "Unable to connect to development server"
**Solution:**
1. Make sure Metro Bundler is running
2. Shake device and select "Reload"
3. Check that device/emulator is on same network

#### Issue: "Dependencies not found"
**Solution:**
```bash
rm -rf node_modules
npm install
```

#### Issue: "Port 8081 already in use"
**Solution:**
```bash
npx react-native start --port 8088
```

### Android Specific Issues

#### Issue: "SDK location not found"
**Solution:**
Create `android/local.properties`:
```properties
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```

#### Issue: "Emulator not detected"
**Solution:**
```bash
adb devices
adb reverse tcp:8081 tcp:8081
```

### iOS Specific Issues (macOS)

#### Issue: "CocoaPods not installed"
**Solution:**
```bash
sudo gem install cocoapods
```

#### Issue: "Xcode version mismatch"
**Solution:**
```bash
sudo xcode-select --switch /Applications/Xcode.app
```

## 📱 Development Tips

### Hot Reload
- **Shake device** (or Ctrl+M / Cmd+D) to open developer menu
- Enable **Hot Reload** for automatic updates

### Debugging
- Use **Chrome DevTools** via developer menu → "Debug"
- Use **React Native Debugger** for better experience
- Enable **Performance Monitor** to check FPS

### Useful Commands
```bash
# Clear cache
npm start -- --reset-cache

# Check what's using port 8081
npx react-native info

# List connected devices
adb devices (Android)
xcrun simctl list devices (iOS)

# Install on specific device
npx react-native run-android --deviceId=DEVICE_ID
npx react-native run-ios --device="iPhone Name"
```

## 🎨 Customization

### Change App Name
1. Update `app.json`: Change `name` and `displayName`
2. Run: `npx react-native-rename "NewAppName"`

### Change App Icon
Replace icon files in:
- Android: `android/app/src/main/res/mipmap-*`
- iOS: `ios/YourApp/Images.xcassets/AppIcon.appiconset`

### Change Colors
Edit `src/styles/colors.ts` to customize the color scheme

### Change Fonts
1. Add font files to `assets/fonts/`
2. Update `react-native.config.js`
3. Run: `npx react-native link`

## 📚 Next Steps

1. **Explore the codebase**: Check out `PROJECT_DOCUMENTATION.md`
2. **Read component docs**: See `src/components/` folder
3. **Understand data flow**: Review `src/data/mockData.ts`
4. **Learn navigation**: Check `src/navigation/` folder
5. **Study styling**: Review `src/styles/` folder

## 🆘 Getting Help

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Review **PROJECT_DOCUMENTATION.md**
3. Check React Native docs: https://reactnative.dev/
4. Check React Navigation docs: https://reactnavigation.org/

## 🎉 Success!

If the app is running, congratulations! You now have a fully functional Punjab College LMS mobile application.

### What You Can Do Next:
- ✅ Explore all student features
- ✅ Test on different screen sizes
- ✅ Try the demo credentials
- ✅ Review the code structure
- ✅ Customize the theme
- ✅ Add new features

## 📞 Support

For questions or issues:
- Email: support@punjabcollege.edu.pk
- Documentation: See PROJECT_DOCUMENTATION.md
- README: See README.md

---

**Happy Coding! 🚀**