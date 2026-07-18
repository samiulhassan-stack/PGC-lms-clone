# 🚀 How to Run Punjab College LMS App

## Quick Start - Run on Android Emulator

### Step 1: Open Android Emulator
1. Open **Android Studio**
2. Click **"More Actions"** → **"Virtual Device Manager"** (or press **Ctrl+Shift+A** and type "AVD Manager")
3. Click **▶️ Play button** on any emulator (or create a new one)
4. Wait for the emulator to fully boot (you'll see the home screen)

### Step 2: Open Terminal in Project Folder
1. Open **Command Prompt** or **PowerShell**
2. Navigate to project folder:
   ```cmd
   cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
   ```

### Step 3: Start Metro Bundler
In the terminal, run:
```cmd
npm start
```

Wait for Metro Bundler to start. You'll see:
```
Welcome to Metro v0.xx.x
...
To reload the app press "r"
To open developer menu press "d"
```

### Step 4: Run on Android (in a NEW terminal window)
Open **another terminal** window and run:
```cmd
cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
npm run android
```

OR

```cmd
cd C:\Users\USer\ReactNativeProjects\MyFirstAppCLI
npx react-native run-android
```

### Step 5: Wait for Build and Installation
The app will:
1. Build the Android project (first time takes 3-5 minutes)
2. Install on emulator
3. Launch automatically

### Step 6: Login and Test
Once the app launches:
1. You'll see the **Welcome Screen** with Punjab College logo
2. Tap **"Get Started"**
3. Select **"Student"** role
4. Login with demo credentials:
   - **Email**: `student@pgc.edu.pk`
   - **Password**: `demo123`
5. Explore the app! 🎉

---

## 🔧 Troubleshooting

### Issue: "Cannot find emulator"
**Solution:** Make sure Android emulator is running before executing `npm run android`

### Issue: "Metro bundler not starting"
**Solution:** Run this command:
```cmd
npx react-native start --reset-cache
```

### Issue: "Build failed"
**Solution:** Clean and rebuild:
```cmd
cd android
gradlew clean
cd ..
npm run android
```

### Issue: "Port 8081 already in use"
**Solution:** Kill the process and restart:
```cmd
npx kill-port 8081
npm start
```

### Issue: "Red screen errors"
**Solution:** 
1. Press **R** on keyboard (or shake device) to reload
2. If that doesn't work, close app and run: `npm start -- --reset-cache`

---

## 🎯 Alternative: Run Specific Commands

### Start Metro Bundler Only:
```cmd
npm start
```

### Run on Android (Metro must be running):
```cmd
npm run android
```

### Run on specific device:
```cmd
npx react-native run-android --deviceId=DEVICE_ID
```

### List connected devices:
```cmd
adb devices
```

### Open Developer Menu:
- Press **Ctrl+M** (Windows/Linux)
- Or press **Cmd+M** (macOS)
- Or shake the device

---

## 📱 App Features to Test

Once logged in, test these features:

### 1. Dashboard (Home Tab)
- View attendance, CGPA, courses, assignments
- Try quick access shortcuts
- Pull down to refresh

### 2. Courses Tab
- Browse all courses
- Filter by semester
- Search courses

### 3. Assignments Tab
- View pending assignments
- Filter by status
- Check due dates

### 4. Notices Tab
- Read college notices
- Filter by type
- Search notices

### 5. Profile Tab
- View student information
- Check academic details
- Access settings

### 6. Other Features (from Dashboard)
- Attendance tracking
- Results viewing
- Timetable
- Events

---

## 💡 Pro Tips

1. **Hot Reload**: Change code and press **R** to reload instantly
2. **Fast Refresh**: Enabled by default - saves state during reload
3. **Developer Menu**: Press **Ctrl+M** to access debug options
4. **Inspect Element**: Enable from developer menu
5. **Performance Monitor**: Show FPS from developer menu

---

## ✅ Success Checklist

- [ ] Android Studio installed
- [ ] Android emulator running
- [ ] Terminal opened in project folder
- [ ] Metro bundler started (`npm start`)
- [ ] App running on emulator (`npm run android`)
- [ ] Welcome screen visible
- [ ] Successfully logged in
- [ ] All tabs working

---

## 🆘 Need Help?

### Check These First:
1. Is the emulator fully booted?
2. Is Metro bundler running?
3. Did the build complete successfully?
4. Check terminal for error messages

### Common Commands:
```cmd
# Check React Native installation
npx react-native doctor

# Check connected devices
adb devices

# Restart Metro bundler
npm start -- --reset-cache

# Reinstall dependencies
npm install

# Clean build
cd android
gradlew clean
cd ..
```

---

## 🎉 You're All Set!

Your Punjab College LMS app should now be running on the emulator!

**Demo Login:**
- Email: `student@pgc.edu.pk`
- Password: `demo123`

Enjoy exploring the app! 🚀

---

**Version**: 1.0.0  
**Last Updated**: July 2026