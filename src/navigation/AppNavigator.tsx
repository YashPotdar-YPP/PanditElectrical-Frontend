import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home';
import WorkerList from '../screens/WorkerList';
import WorkerForm from '../screens/WorkerForm';
import SiteList from '../screens/SiteList';
import SiteForm from '../screens/SiteForm';
import AttendanceList from '../screens/AttendanceList';
import MarkAttendance from '../screens/MarkAttendance';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Workers" component={WorkerList} />
      <Stack.Screen name="WorkerForm" component={WorkerForm} />
      <Stack.Screen name="Sites" component={SiteList} />
      <Stack.Screen name="SiteForm" component={SiteForm} />
      <Stack.Screen name="Attendance" component={AttendanceList} />
      <Stack.Screen name="MarkAttendance" component={MarkAttendance} />
    </Stack.Navigator>
  );
};

export default AppNavigator;