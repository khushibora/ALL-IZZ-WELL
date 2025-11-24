import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/Login';
import RegisterScreen from '../screens/Register';
import StudentDashboard from '../screens/studentDashboard';
import MoodLogs from '../screens/MoodLogs';
import Journal from '../screens/Journal';
import Counselor from '../screens/Counselor';
import Community from '../screens/Community';
import Chatbot from '../screens/Chatbot';
import Tests from '../screens/Tests';
import PHQ9 from '../screens/PHQ9';
import GAD7 from '../screens/GAD7';
import Profile from '../screens/Profile';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="StudentDashboard"
      screenOptions={{
        headerShown: false,
      }}
    >

      {/* TEMPORARILY DISABLED AUTH SCREENS FOR UI DEVELOPMENT */}
      {/* <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} /> */}

      {/* MAIN SCREENS */}
      <Stack.Screen name="StudentDashboard" component={StudentDashboard} />
      <Stack.Screen name="MoodLogs" component={MoodLogs} />
      <Stack.Screen name="Journal" component={Journal} />
      <Stack.Screen name="Counselor" component={Counselor} />
      <Stack.Screen name="Community" component={Community} />
      <Stack.Screen name="Chatbot" component={Chatbot} />
      <Stack.Screen name="Tests" component={Tests} />
      <Stack.Screen name="PHQ9" component={PHQ9} />
      <Stack.Screen name="GAD7" component={GAD7} />
      <Stack.Screen name="Profile" component={Profile} />

    </Stack.Navigator>
  );
};

export default AppNavigator;
