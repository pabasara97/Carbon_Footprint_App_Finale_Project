import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ResultScreen from './screens/ResultScreen';
import Home from './screens/Home';
import Tips from './screens/Tips';
import PushNotification from './screens/PushNotification';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import CalculatorScreen from './screens/CalculatorScreen';
import TrackActivityScreen from './screens/TrackActivityScreen';
import Quiz from './screens/Quiz';
import Rewards from './screens/Rewards';
import Ratings from './screens/Ratings';
import EventsScreen from './screens/EventsScreen';
import SearchScreen from './screens/SearchScreen';






const Stack = createStackNavigator();

const App = () => {
  return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Welcome">
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Stack.Screen name="Calculator" component={CalculatorScreen} />
          <Stack.Screen name="Result" component={ResultScreen} />
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Tips" component={Tips} />
          <Stack.Screen name="Notifications" component={PushNotification} />
          <Stack.Screen name="TrackActivity" component={TrackActivityScreen} />
          <Stack.Screen name="Quiz" component={Quiz} />
          <Stack.Screen name="Rewards" component={Rewards} />
          <Stack.Screen name="Ratings" component={Ratings} />
          <Stack.Screen name="EventsScreen" component={EventsScreen} />
          <Stack.Screen name="SearchScreen" component={SearchScreen} />

       
        </Stack.Navigator>
      </NavigationContainer>
    
  );
};

export default App;
