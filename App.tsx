import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import ChallengeNavigator from './src/navigation/ChallengeNavigator';
import globalStyles, { colors } from './src/styles/globalStyles';

const App = (): React.JSX.Element => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <View style={globalStyles.splashScreen}>
        <StatusBar animated barStyle="dark-content" backgroundColor="#fff" />
        <Text style={globalStyles.splashText}>
          Challenge
        
          App
        </Text>
        <Text style={[globalStyles.splashText, styles.subText]}>
          Three Stage Challenge
        </Text>
      </View>
    );
  }

  return <ChallengeNavigator />;
};

const styles = StyleSheet.create({
  subText: {
    color: '#000',
    fontSize: 28,
  },
});

export default App;
