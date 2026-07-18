import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text } from 'react-native';

import AdminDashboard       from '../screens/Admin/AdminDashboard';
import AdminStudentsScreen  from '../screens/Admin/AdminStudentsScreen';
import AdminTeachersScreen  from '../screens/Admin/AdminTeachersScreen';
import AdminReportsScreen   from '../screens/Admin/AdminReportsScreen';
import AdminSettingsScreen  from '../screens/Admin/AdminSettingsScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ── Home Stack (Dashboard + sub-navigation targets) ───────────────────────
const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AdminDashboard"  component={AdminDashboard} />
    <Stack.Screen name="AdminStudents"   component={AdminStudentsScreen} />
    <Stack.Screen name="AdminTeachers"   component={AdminTeachersScreen} />
    <Stack.Screen name="AdminReports"    component={AdminReportsScreen} />
    <Stack.Screen name="AdminSettings"   component={AdminSettingsScreen} />
  </Stack.Navigator>
);

const StudentsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="StudentsList" component={AdminStudentsScreen} />
  </Stack.Navigator>
);

const TeachersStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="TeachersList" component={AdminTeachersScreen} />
  </Stack.Navigator>
);

const ReportsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ReportsList" component={AdminReportsScreen} />
  </Stack.Navigator>
);

const SettingsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="SettingsMain" component={AdminSettingsScreen} />
  </Stack.Navigator>
);

// ── Tab Icon ──────────────────────────────────────────────────────────────
const TabIcon = ({
  focused, icon, label,
}: { focused: boolean; icon: string; label: string }) => (
  <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 4 }}>
    <View style={{
      width: 48, height: 32, borderRadius: 16,
      alignItems: 'center', justifyContent: 'center',
      backgroundColor: focused ? '#F3E5F5' : 'transparent',
    }}>
      <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.55 }}>{icon}</Text>
    </View>
    <Text style={{
      fontSize: 10,
      color: focused ? '#7B1FA2' : '#999',
      fontWeight: focused ? '700' : '400',
      marginTop: 2,
    }}>
      {label}
    </Text>
  </View>
);

// ── Bottom Tabs ───────────────────────────────────────────────────────────
const AdminBottomTabs = () => (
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
    <Tab.Screen
      name="HomeTab"
      component={HomeStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="🏠" label="Home" /> }}
    />
    <Tab.Screen
      name="StudentsTab"
      component={StudentsStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="👨‍🎓" label="Students" /> }}
    />
    <Tab.Screen
      name="TeachersTab"
      component={TeachersStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="👨‍🏫" label="Teachers" /> }}
    />
    <Tab.Screen
      name="ReportsTab"
      component={ReportsStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="📊" label="Reports" /> }}
    />
    <Tab.Screen
      name="SettingsTab"
      component={SettingsStack}
      options={{ tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="⚙️" label="Settings" /> }}
    />
  </Tab.Navigator>
);

export default AdminBottomTabs;