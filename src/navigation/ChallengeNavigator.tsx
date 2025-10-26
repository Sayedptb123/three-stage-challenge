import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChallengeProvider } from '../context/ChallengeContext';
import StartScreen from '../screens/StartScreen';
import ChallengeStageScreen from '../screens/ChallengeStageScreen';
import ResultScreen from '../screens/ResultScreen';

export type ChallengeStackParamList = {
  Start: undefined;
  ChallengeStage: undefined;
  ResultScreen: undefined;
};

const Stack = createNativeStackNavigator<ChallengeStackParamList>();

const ChallengeNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <ChallengeProvider>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="Start" component={StartScreen} />
          <Stack.Screen
            name="ChallengeStage"
            component={ChallengeStageScreen}
          />
          <Stack.Screen name="ResultScreen" component={ResultScreen} />
        </Stack.Navigator>
      </ChallengeProvider>
    </NavigationContainer>
  );
};

export default ChallengeNavigator; 