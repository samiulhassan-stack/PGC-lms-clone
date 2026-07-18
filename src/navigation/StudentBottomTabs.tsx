import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

import StudentDashboard from '../screens/Student/StudentDashboard';
import CoursesScreen from '../screens/Student/CoursesScreen';
import AssignmentsScreen from '../screens/Student/AssignmentsScreen';
import NoticesScreen from '../screens/Student/NoticesScreen';
import ProfileScreen from '../screens/Student/ProfileScreen';

import { Colors } from '../styles/colors';
import { Typography } from '../styles/typography';
import { Spacing } from '../styles/spacing';

export type StudentTabParamList = {
  Dashboard: undefined;
  Courses: undefined;
  Assignments: undefined;
  Notices: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<StudentTabParamList>();

interface TabIconProps {
  focused: boolean;
  icon: string;
  label: string;
}

const TabIcon: React.FC<TabIconProps> = ({ focused, icon, label }) => (
  <View style={styles.tabIconContainer}>
    <View style={[
      styles.iconBackground,
      focused && styles.iconBackgroundActive
    ]}>
      <Text style={[styles.tabIcon, { opacity: focused ? 1 : 0.6 }]}>
        {icon}
      </Text>
    </View>
    <Text style={[
      styles.tabLabel, 
      { color: focused ? Colors.primary : Colors.textHint }
    ]}>
      {label}
    </Text>
  </View>
);

const StudentBottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textHint,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={StudentDashboard}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="🏠" label="Home" />
          ),
        }}
      />
      
      <Tab.Screen
        name="Courses"
        component={CoursesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="📚" label="Courses" />
          ),
        }}
      />
      
      <Tab.Screen
        name="Assignments"
        component={AssignmentsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="📝" label="Tasks" />
          ),
        }}
      />
      
      <Tab.Screen
        name="Notices"
        component={NoticesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="📢" label="Notices" />
          ),
        }}
      />
      
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="👤" label="Profile" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default StudentBottomTabs;

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    elevation: 8,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
  },

  iconBackground: {
    width: 48,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },

  iconBackgroundActive: {
    backgroundColor: Colors.primaryLight,
  },

  tabIcon: {
    fontSize: 22,
  },

  tabLabel: {
    ...Typography.caption,
    fontSize: 10,
    fontWeight: '500',
  },
});