# 🚀 Complete Guide to Run Punjab College LMS App

## 🎯 Three Ways to Run the App

### **Method 1: Using Batch Script (Easiest)** ⭐ Recommended

1. **Start Android Emulator First**
   - Open Android Studio
   - Start any emulator from AVD Manager

2. **Double-click the script**
   - Find `start-app.bat` in the project folder
   - Double-click to run
   - Wait for the app to install and launch

### **Method 2: Manual Commands (Traditional)**

1. **Open Terminal (Command Prompt or PowerShell)**
   ```cmd
   cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
   ```

2. **Start Metro Bundler**
   ```cmd
   npm start
   ```

3. **Open NEW Terminal Window**
   ```cmd
   cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
   npm run android
   ```

### **Method 3: Separate Steps (For Troubleshooting)**

**Terminal 1 - Metro Bundler:**
```cmd
cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
npm start
```

**Terminal 2 - Build & Run:**
```cmd
cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
npx react-native run-android
```

---

## 📝 Step-by-Step Instructions (Detailed)

### Step 1: Prepare Android Emulator

#### Option A: Use Existing Emulator
1. Open **Android Studio**
2. Click three dots (⋮) → **Virtual Device Manager**
3. Click **▶️ Play** on any emulator
4. Wait until you see the Android home screen (1-2 minutes)

#### Option B: Create New Emulator
1. Open **Android Studio**
2. Click three dots (⋮) → **Virtual Device Manager**
3. Click **"Create Device"**
4. Select **Pixel 5** → Click **Next**
5. Select **R (API Level 30)** → Click **Next**
6. Click **Finish**
7. Click **▶️ Play** to start it

### Step 2: Verify Emulator is Running

Open Command Prompt and run:
```cmd
adb devices
```

You should see:
```
List of devices attached
emulator-5554   device
```

If you see `offline` or no devices, restart the emulator.

### Step 3: Navigate to Project

```cmd
cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
```

### Step 4: Start Metro Bundler

```cmd
npm start
```

**Wait for this message:**
```
Welcome to Metro!
To reload the app press "r"
To open developer menu press "d"
```

**Keep this terminal window open!**

### Step 5: Run on Android

**Open a NEW Command Prompt window:**

```cmd
cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
npm run android
```

### Step 6: Wait for Build

**First-time build:**
- Takes 3-5 minutes
- You'll see Gradle building
- Wait for "BUILD SUCCESSFUL"

**Subsequent builds:**
- Takes 30-60 seconds
- Much faster after first time

### Step 7: App Launches

The app will automatically:
1. Install on emulator
2. Launch
3. Show the Welcome Screen

### Step 8: Test the App

1. **Welcome Screen** - Tap "Get Started"
2. **Role Selection** - Select "Student"
3. **Login** - Use these credentials:
   - Email: `student@pgc.edu.pk`
   - Password: `demo123`
4. **Dashboard** - Explore all features!

---

## 🎨 What You'll See

### Welcome Screen
- 🎓 Punjab College logo
- Beautiful animations
- "Get Started" button

### Role Selection
- 3 role cards: Student, Teacher, Admin
- Each with description
- Tap to continue

### Login Screen
- Email input field
- Password input field
- Show/hide password button
- Remember me checkbox
- Demo credentials shown
- Sign in button

### Student Dashboard
- Welcome message with your name
- 4 stat cards: Attendance, CGPA, Courses, Assignments
- 6 quick access buttons
- Recent courses list
- Latest notices
- Pending assignments

### Bottom Navigation (5 Tabs)
1. 🏠 **Home** - Dashboard
2. 📚 **Courses** - Course list
3. 📝 **Tasks** - Assignments
4. 📢 **Notices** - Announcements
5. 👤 **Profile** - Your info

---

## 🔧 Troubleshooting

### Problem: "Cannot find emulator"

**Check:**
```cmd
adb devices
```

**Solution:**
- Make sure emulator is running
- Restart emulator if it shows `offline`
- Try: `adb kill-server` then `adb start-server`

### Problem: "Metro bundler won't start"

**Solution:**
```cmd
# Clear cache and restart
npx react-native start --reset-cache
```

### Problem: "Build failed" or "Gradle errors"

**Solution 1: Clean build**
```cmd
cd android
gradlew clean
cd ..
npm run android
```

**Solution 2: Delete build folders**
```cmd
cd android
rmdir /s /q app\build
cd ..
npm run android
```

### Problem: "Port 8081 already in use"

**Solution:**
```cmd
# Find what's using the port
netstat -ano | findstr :8081

# Kill the process (replace PID with actual number)
taskkill /PID [PID] /F

# Or use npx
npx kill-port 8081

# Then restart
npm start
```

### Problem: "Red screen with errors"

**Solution:**
1. Press **R** on keyboard to reload
2. Or shake emulator (Ctrl+Shift+Z)
3. Or restart Metro: `npm start -- --reset-cache`

### Problem: "White screen / App won't load"

**Solution:**
1. Make sure Metro bundler is running
2. Check emulator internet connection
3. Try: Press **R** to reload
4. Try: `npm start -- --reset-cache`

### Problem: "Dependencies not found"

**Solution:**
```cmd
# Reinstall dependencies
npm install

# For iOS (if on macOS)
cd ios
pod install
cd ..
```

---

## 🎯 Quick Commands Reference

### Basic Commands
```cmd
# Start Metro Bundler
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Install dependencies
npm install

# Clear cache
npm start -- --reset-cache

# Check environment
npx react-native doctor
```

### Android Specific
```cmd
# List devices
adb devices

# Reverse port (for debugging)
adb reverse tcp:8081 tcp:8081

# Restart ADB
adb kill-server
adb start-server

# Uninstall app
adb uninstall com.myfirstappcli

# View logs
adb logcat
```

### Gradle Commands (in android folder)
```cmd
# Clean build
gradlew clean

# Build debug APK
gradlew assembleDebug

# Build release APK
gradlew assembleRelease
```

---

## 💡 Developer Tips

### Hot Reload
- Change code → Press **R** on keyboard
- App reloads instantly with changes

### Fast Refresh
- Enabled by default
- Preserves component state during reload

### Developer Menu
- Press **Ctrl+M** (Windows)
- Or **Cmd+M** (macOS)
- Or shake emulator

### Performance Monitor
1. Open Developer Menu (Ctrl+M)
2. Select "Show Performance Monitor"
3. See FPS and memory usage

### Debug with Chrome
1. Open Developer Menu (Ctrl+M)
2. Select "Debug"
3. Chrome will open with React DevTools

### Inspect Elements
1. Open Developer Menu (Ctrl+M)
2. Select "Toggle Inspector"
3. Tap elements to inspect

---

## 📊 Build Times

### First Build
- **Time**: 3-5 minutes
- **Why**: Downloads Gradle, builds native code
- **Normal**: Yes, this is expected

### Subsequent Builds
- **Time**: 30-60 seconds
- **Why**: Only changed files rebuild
- **Much faster**: Yes!

### Clean Build
- **Time**: 2-3 minutes
- **Why**: Rebuilds everything
- **When**: After major changes

---

## ✅ Success Indicators

You'll know it's working when you see:

### In Metro Terminal:
```
Welcome to Metro!
  Fast - Scalable - Integrated

To reload the app press "r"
To open developer menu press "d"
```

### In Build Terminal:
```
info Launching emulator...
info Installing the app...
BUILD SUCCESSFUL in Xs
info Running /path/to/adb ...
Starting: Intent { ... }
```

### In Emulator:
- App icon appears
- App launches automatically
- Welcome screen shows
- Smooth animations

---

## 🎓 App Features to Test

### After Login, Test:

#### Dashboard Tab
- ✅ View stats (Attendance, CGPA, Courses, Assignments)
- ✅ Try quick access buttons
- ✅ Pull down to refresh
- ✅ Tap on course cards

#### Courses Tab
- ✅ Browse all courses
- ✅ Search for courses
- ✅ Filter by semester
- ✅ Tap on course to see details

#### Assignments Tab
- ✅ View all assignments
- ✅ Filter by status
- ✅ Check due dates
- ✅ Tap for details

#### Notices Tab
- ✅ Read announcements
- ✅ Filter by type
- ✅ Search notices
- ✅ Tap to read full notice

#### Profile Tab
- ✅ View your information
- ✅ Check academic details
- ✅ Navigate to settings
- ✅ Try logout (then login again)

#### Additional Features (from Dashboard quick access)
- ✅ Attendance tracking
- ✅ Results viewing
- ✅ Timetable
- ✅ Events calendar

---

## 🆘 Still Having Issues?

### Check These:

1. **Node.js installed?**
   ```cmd
   node --version
   npm --version
   ```

2. **Android SDK installed?**
   ```cmd
   echo %ANDROID_HOME%
   ```

3. **Java JDK installed?**
   ```cmd
   java -version
   ```

4. **React Native environment?**
   ```cmd
   npx react-native doctor
   ```

### Get Detailed Logs

```cmd
# View Metro logs
npm start

# View Android logs
adb logcat

# View React Native logs
npx react-native log-android
```

---

## 🎉 You're Ready!

Follow these steps and your Punjab College LMS app will be running smoothly!

**Remember:**
1. ✅ Start emulator first
2. ✅ Run `npm start` (Metro)
3. ✅ Run `npm run android` (in new terminal)
4. ✅ Wait for build
5. ✅ Login and explore!

**Demo Login:**
- **Email**: `student@pgc.edu.pk`
- **Password**: `demo123`

---

**Happy Testing! 🚀**  
**Version 1.0.0**