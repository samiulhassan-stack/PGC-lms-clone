import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

// Screens
import StudentDashboard   from '../screens/Student/StudentDashboard';
import CoursesScreen      from '../screens/Student/CoursesScreen';
import AssignmentsScreen  from '../screens/Student/AssignmentsScreen';
import NoticesScreen      from '../screens/Student/NoticesScreen';
import ProfileScreen      from '../screens/Student/ProfileScreen';
import AttendanceScreen   from '../screens/Student/AttendanceScreen';
import ResultsScreen      from '../screens/Student/ResultsScreen';
import TimetableScreen    from '../screens/Student/TimetableScreen';
import EventsScreen       from '../screens/Student/EventsScreen';
import FeeScreen          from '../screens/Student/FeeScreen';
import LibraryScreen      from '../screens/Student/LibraryScreen';
import ExamScheduleScreen from '../screens/Student/ExamScheduleScreen';
import SettingsScreen     from '../screens/Student/SettingsScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ── Home stack (Dashboard + all sub-screens) ──────────────────────────────
const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="StudentDashboard" component={StudentDashboard} />
    <Stack.Screen name="Attendance"       component={AttendanceScreen} />
    <Stack.Screen name="Results"          component={ResultsScreen} />
    <Stack.Screen name="Timetable"        component={TimetableScreen} />
    <Stack.Screen name="Events"           component={EventsScreen} />
    <Stack.Screen name="Fee"              component={FeeScreen} />
    <Stack.Screen name="Library"          component={LibraryScreen} />
    <Stack.Screen name="ExamSchedule"     component={ExamScheduleScreen} />
    <Stack.Screen name="Settings"         component={SettingsScreen} />
  </Stack.Navigator>
);

// ── Courses stack ─────────────────────────────────────────────────────────
const CoursesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="CoursesList" component={CoursesScreen} />
  </Stack.Navigator>
);

// ── Assignments stack ─────────────────────────────────────────────────────
const AssignmentsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AssignmentsList" component={AssignmentsScreen} />
  </Stack.Navigator>
);

// ── Notices stack ─────────────────────────────────────────────────────────
const NoticesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="NoticesList" component={NoticesScreen} />
  </Stack.Navigator>
);

// ── Profile stack ─────────────────────────────────────────────────────────
const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="StudentProfile" component={ProfileScreen} />
    <Stack.Screen name="Settings"       component={SettingsScreen} />
  </Stack.Navigator>
);

// ── Tab Icon ──────────────────────────────────────────────────────────────
const TabIcon = ({ focused, icon, label }: { focused: boolean; icon: string; label: string }) => (
  <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 4 }}>
    <View style={{
      width: 48, height: 32, borderRadius: 16,
      alignItems: 'center', justifyContent: 'center',
      backgroundColor: focused ? '#E8F1FF' : 'transparent',
    }}>
      <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.55 }}>{icon}</Text>
    </View>
    <Text style={{
      fontSize: 10,
      color: focused ? '#0A4FA3' : '#999',
      fontWeight: focused ? '700' : '400',
      marginTop: 2,
    }}>
      {label}
    </Text>
  </View>
);

// ── Bottom Tabs ───────────────────────────────────────────────────────────
const StudentBottomTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: false,
      tabBarStyle: {
        height: 70,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        elevation: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        paddingTop: 8,
        paddingBottom: 8,
      },
    }}
  >
    <Tab.Screen name="HomeTab"
      component={HomeStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="🏠" label="Home" /> }}
    />
    <Tab.Screen name="CoursesTab"
      component={CoursesStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="📚" label="Courses" /> }}
    />
    <Tab.Screen name="AssignmentsTab"
      component={AssignmentsStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="📝" label="Tasks" /> }}
    />
    <Tab.Screen name="NoticesTab"
      component={NoticesStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="📢" label="Notices" /> }}
    />
    <Tab.Screen name="ProfileTab"
      component={ProfileStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="👤" label="Profile" /> }}
    />
  </Tab.Navigator>
);

export default StudentBottomTabs;