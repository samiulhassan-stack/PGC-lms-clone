import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen       from '../screens/Splash/WelcomeScreen';
import RoleSelectionScreen from '../screens/Auth/RoleSelectionScreen';
import LoginScreen         from '../screens/Auth/LoginScreen';
import StudentBottomTabs   from './StudentBottomTabs_Simple';
import TeacherBottomTabs   from './TeacherBottomTabs';
import AdminBottomTabs     from './AdminBottomTabs';

export type RootStackParamList = {
  Welcome:       undefined;
  RoleSelection: undefined;
  Login:         { role?: string };
  StudentApp:    undefined;
  TeacherApp:    undefined;
  AdminApp:      undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="Welcome"       component={WelcomeScreen} />
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <Stack.Screen name="Login"         component={LoginScreen} />
      <Stack.Screen name="StudentApp"    component={StudentBottomTabs} />
      <Stack.Screen name="TeacherApp"    component={TeacherBottomTabs} />
      <Stack.Screen name="AdminApp"      component={AdminBottomTabs} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;