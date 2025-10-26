import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../styles/colors';
import globalStyles from '../styles/globalStyles';

const StartScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Three-Stage Challenge</Text>
      <Text style={styles.subtitle}>
        Test your knowledge across three stages
      </Text>
      <Text style={styles.description}>
        • Answer each prompt correctly to advance
      </Text>
      <Text style={styles.description}>
        • Maximum 3 wrong attempts per stage
      </Text>
      <Text style={styles.description}>
        • One hint available per stage
      </Text>
      <Text style={styles.description}>
        • Aim for a perfect run!
      </Text>
      
      <TouchableOpacity
        style={[globalStyles.submitButton, styles.button]}
        onPress={() => navigation.navigate('ChallengeStage')}
      >
        <Text style={globalStyles.buttonTitle}>Begin Challenge</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: colors.primaryColor,
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
  },
  description: {
    fontSize: 16,
    color: '#333',
    marginBottom: 12,
    paddingLeft: 20,
  },
  button: {
    marginTop: 60,
  },
});

export default StartScreen;
