import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useChallenge } from '../context/ChallengeContext';
import { colors } from '../styles/colors';
import globalStyles from '../styles/globalStyles';
import AppTextInput from '../components/AppTextInput';

const ChallengeStageScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const {
    stages,
    currentStageIndex,
    misses,
    hintUsed,
    showHint,
    setShowHint,
    setHintUsed,
    incrementMiss,
    handleCorrectAnswer,
    resetChallenge,
  } = useChallenge();

  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');

  const currentStage = stages[currentStageIndex];
  const isLastStage = currentStageIndex === stages.length - 1;
  const canSubmit = answer.trim().length > 0;

  const handleSubmit = () => {
    const isCorrect =
      answer.toLowerCase().trim() === currentStage.answer.toLowerCase();

    if (isCorrect) {
      setFeedback('Correct! Moving to next stage...');
      setTimeout(() => {
        if (isLastStage) {
          handleCorrectAnswer();
          setTimeout(() => {
            navigation.navigate('ResultScreen');
          }, 100);
        } else {
          handleCorrectAnswer();
        }
        setAnswer('');
        setFeedback('');
      }, 1500);
    } else {
      const newMissCount = misses + 1;
      setFeedback(
        `Incorrect! ${3 - newMissCount} attempts remaining.`
      );
      setTimeout(() => {
        if (newMissCount >= 3) {
          Alert.alert(
            'Stage Failed',
            'You have reached the maximum number of attempts.',
            [
              {
                text: 'Continue',
                onPress: () => {
                  incrementMiss();
                  if (isLastStage) {
                    navigation.navigate('ResultScreen');
                  } else {
                    setAnswer('');
                    setFeedback('');
                  }
                },
              },
            ]
          );
        } else {
          incrementMiss();
          setAnswer('');
          setFeedback('');
        }
      }, 1500);
    }
  };

  const handleHint = () => {
    if (!hintUsed) {
      setShowHint(true);
      setHintUsed(true);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.stageNumber}>
          Stage {currentStageIndex + 1} of {stages.length}
        </Text>
        <View style={styles.missCounter}>
          <Text style={styles.missText}>
            Misses: {misses}/3
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.prompt}>{currentStage.prompt}</Text>

        {showHint && (
          <View style={styles.hintContainer}>
            <Text style={styles.hintLabel}>Hint:</Text>
            <Text style={styles.hintText}>{currentStage.hint}</Text>
          </View>
        )}

        <AppTextInput
          value={answer}
          onChangeText={setAnswer}
          placeholder="Enter your answer"
          autoCapitalize="none"
          autoCorrect={false}
          style={styles.input}
        />

        {feedback ? (
          <Text style={feedback.includes('Correct') ? styles.successText : styles.errorText}>
            {feedback}
          </Text>
        ) : null}

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              globalStyles.submitButton,
              styles.button,
              !canSubmit && styles.buttonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={!canSubmit}
          >
            <Text style={globalStyles.buttonTitle}>Submit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.hintButton,
              hintUsed && styles.hintButtonDisabled,
            ]}
            onPress={handleHint}
            disabled={hintUsed}
          >
            <Text style={[
              styles.hintButtonText,
              hintUsed && styles.hintButtonTextDisabled,
            ]}>
              {hintUsed ? 'Hint Used' : 'Get Hint'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={styles.resetButton}
        onPress={() => {
          Alert.alert(
            'Reset Challenge',
            'Are you sure you want to reset and return to start?',
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Reset',
                style: 'destructive',
                onPress: () => {
                  resetChallenge();
                  navigation.navigate('Start');
                },
              },
            ]
          );
        }}
      >
        <Text style={styles.resetButtonText}>Reset Challenge</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  stageNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  missCounter: {
    backgroundColor: '#fff3cd',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  missText: {
    fontSize: 14,
    color: '#856404',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  prompt: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 30,
    lineHeight: 32,
  },
  hintContainer: {
    backgroundColor: '#d1ecf1',
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
    borderLeftWidth: 4,
    borderLeftColor: '#0c5460',
  },
  hintLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0c5460',
    marginBottom: 5,
  },
  hintText: {
    fontSize: 16,
    color: '#0c5460',
  },
  input: {
    marginBottom: 20,
  },
  successText: {
    color: '#28a745',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  errorText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 20,
  },
  button: {
    marginBottom: 15,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  hintButton: {
    backgroundColor: '#6c757d',
    height: 50,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hintButtonDisabled: {
    backgroundColor: '#d6d8da',
  },
  hintButtonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  hintButtonTextDisabled: {
    color: '#6c757d',
  },
  resetButton: {
    padding: 15,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#6c757d',
    fontSize: 16,
  },
});

export default ChallengeStageScreen;
