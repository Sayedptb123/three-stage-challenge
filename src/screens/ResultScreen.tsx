import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useChallenge } from '../context/ChallengeContext';
import { colors } from '../styles/colors';
import globalStyles from '../styles/globalStyles';

const ResultScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { getResult, resetChallenge } = useChallenge();
  const result = getResult();

  const handlePlayAgain = () => {
    resetChallenge();
    navigation.navigate('Start');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Challenge Complete!</Text>
      </View>

      <View style={styles.resultCard}>
        {result.isPerfectRun ? (
          <>
            <Text style={styles.resultIcon}>🏆</Text>
            <Text style={styles.resultTitle}>Perfect Run!</Text>
            <Text style={styles.resultDescription}>
              Congratulations! You completed all stages with no misses and no
              hints used!
            </Text>
          </>
        ) : result.allStagesCleared ? (
          <>
            <Text style={styles.resultIcon}>✅</Text>
            <Text style={styles.resultTitle}>All Stages Cleared!</Text>
            <Text style={styles.resultDescription}>
              Great job! You completed all stages successfully.
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.resultIcon}>❌</Text>
            <Text style={styles.resultTitle}>Challenge Failed</Text>
            <Text style={styles.resultDescription}>
              You failed on {result.failedStages.length} stage(s):{' '}
              {result.failedStages.join(', ')}
            </Text>
          </>
        )}

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Misses</Text>
            <Text style={styles.statValue}>{result.totalMisses}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Hints Used</Text>
            <Text style={styles.statValue}>{result.totalHints}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Stages Cleared</Text>
            <Text style={styles.statValue}>
              {result.stages.filter((s) => s.passed).length}/{result.stages.length}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <Text style={styles.detailsTitle}>Stage Details</Text>
        {result.stages.map((stageResult, index) => (
          <View key={index} style={styles.stageDetail}>
            <View style={styles.stageDetailHeader}>
              <Text style={styles.stageDetailTitle}>
                Stage {index + 1}:{' '}
                {stageResult.passed ? '✅ Passed' : '❌ Failed'}
              </Text>
            </View>
            <View style={styles.stageDetailInfo}>
              <Text style={styles.stageDetailText}>
                Misses: {stageResult.misses}
              </Text>
              <Text style={styles.stageDetailText}>
                Hint Used: {stageResult.hintUsed ? 'Yes' : 'No'}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[globalStyles.submitButton, styles.button]}
        onPress={handlePlayAgain}
      >
        <Text style={globalStyles.buttonTitle}>Play Again</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  resultCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  resultDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 30,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primaryColor,
  },
  detailsContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 16,
  },
  stageDetail: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  stageDetailHeader: {
    marginBottom: 8,
  },
  stageDetailTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  stageDetailInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: 10,
  },
  stageDetailText: {
    fontSize: 14,
    color: '#666',
  },
  button: {
    marginBottom: 20,
  },
});

export default ResultScreen;
