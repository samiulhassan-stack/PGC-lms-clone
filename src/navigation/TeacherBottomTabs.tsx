import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

import TeacherDashboard           from '../screens/Teacher/TeacherDashboard';
import TeacherCoursesScreen       from '../screens/Teacher/TeacherCoursesScreen';
import TeacherAttendanceScreen    from '../screens/Teacher/TeacherAttendanceScreen';
import TeacherStudentsScreen      from '../screens/Teacher/TeacherStudentsScreen';
import TeacherProfileScreen       from '../screens/Teacher/TeacherProfileScreen';
import TeacherAssignmentsScreen   from '../screens/Teacher/TeacherAssignmentsScreen';
import TeacherResultsScreen       from '../screens/Teacher/TeacherResultsScreen';
import TeacherTimetableScreen     from '../screens/Teacher/TeacherTimetableScreen';
import TeacherAnnouncementsScreen from '../screens/Teacher/TeacherAnnouncementsScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="TeacherDashboard"     component={TeacherDashboard} />
    <Stack.Screen name="TeacherAttendance"    component={TeacherAttendanceScreen} />
    <Stack.Screen name="TeacherAssignments"   component={TeacherAssignmentsScreen} />
    <Stack.Screen name="TeacherResults"       component={TeacherResultsScreen} />
    <Stack.Screen name="TeacherStudents"      component={TeacherStudentsScreen} />
    <Stack.Screen name="TeacherCourses"       component={TeacherCoursesScreen} />
    <Stack.Screen name="TeacherTimetable"     component={TeacherTimetableScreen} />
    <Stack.Screen name="TeacherAnnouncements" component={TeacherAnnouncementsScreen} />
    <Stack.Screen name="TeacherProfile"       component={TeacherProfileScreen} />
  </Stack.Navigator>
);

const CoursesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="CoursesList"       component={TeacherCoursesScreen} />
    <Stack.Screen name="TeacherAttendance" component={TeacherAttendanceScreen} />
    <Stack.Screen name="TeacherStudents"   component={TeacherStudentsScreen} />
  </Stack.Navigator>
);

const AttendanceStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AttendanceMain" component={TeacherAttendanceScreen} />
  </Stack.Navigator>
);

const StudentsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="StudentsList" component={TeacherStudentsScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="TeacherProfileMain"   component={TeacherProfileScreen} />
    <Stack.Screen name="TeacherAnnouncements" component={TeacherAnnouncementsScreen} />
  </Stack.Navigator>
);

const TabIcon = ({ focused, icon, label }: { focused: boolean; icon: string; label: string }) => (
  <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 4 }}>
    <View style={{
      width: 48, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center',
      backgroundColor: focused ? '#E8F1FF' : 'transparent',
    }}>
      <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.55 }}>{icon}</Text>
    </View>
    <Text style={{
      fontSize: 10, color: focused ? '#0A4FA3' : '#999',
      fontWeight: focused ? '700' : '400', marginTop: 2,
    }}>
      {label}
    </Text>
  </View>
);

const TeacherBottomTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: false,
      tabBarStyle: {
        height: 70, backgroundColor: '#FFFFFF',
        borderTopWidth: 1, borderTopColor: '#F0F0F0',
        elevation: 12, shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.08, shadowRadius: 6,
        paddingTop: 8, paddingBottom: 8,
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
    <Tab.Screen name="AttendanceTab"
      component={AttendanceStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="📋" label="Attendance" /> }}
    />
    <Tab.Screen name="StudentsTab"
      component={StudentsStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="👨‍🎓" label="Students" /> }}
    />
    <Tab.Screen name="ProfileTab"
      component={ProfileStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="👤" label="Profile" /> }}
    />
  </Tab.Navigator>
);

export default TeacherBottomTabs;