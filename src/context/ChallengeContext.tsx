import React, { createContext, useContext, useState, useCallback } from 'react';
import challengeData from '../../challengeData.json';
import { ChallengeStage, StageResult, ChallengeResult } from '../types/challenge';

interface ChallengeContextType {
  stages: ChallengeStage[];
  currentStageIndex: number;
  stageResults: StageResult[];
  misses: number;
  hintUsed: boolean;
  showHint: boolean;
  setShowHint: (show: boolean) => void;
  setHintUsed: (used: boolean) => void;
  incrementMiss: () => void;
  handleCorrectAnswer: () => void;
  handleStageComplete: () => void;
  resetChallenge: () => void;
  getResult: () => ChallengeResult;
}

const ChallengeContext = createContext<ChallengeContextType | undefined>(
  undefined
);

export const ChallengeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [stages] = useState<ChallengeStage[]>(challengeData.stages);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [stageResults, setStageResults] = useState<StageResult[]>([]);
  const [misses, setMisses] = useState(0);
  const [hintUsed, setHintUsed] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleStageComplete = useCallback(() => {
    const result: StageResult = {
      stageIndex: currentStageIndex,
      passed: misses < 3,
      misses: misses,
      hintUsed: hintUsed,
    };

    setStageResults((prevResults) => [...prevResults, result]);

    if (currentStageIndex < stages.length - 1) {
      setCurrentStageIndex(currentStageIndex + 1);
      setMisses(0);
      setHintUsed(false);
      setShowHint(false);
    }
  }, [currentStageIndex, misses, hintUsed, stages.length]);

  const incrementMiss = useCallback(() => {
    setMisses((prevMisses) => {
      const newMisses = prevMisses + 1;
      if (newMisses >= 3) {
        setTimeout(() => {
          handleStageComplete();
        }, 0);
      }
      return newMisses;
    });
  }, [handleStageComplete]);

  const handleCorrectAnswer = useCallback(() => {
    handleStageComplete();
  }, [handleStageComplete]);

  const resetChallenge = useCallback(() => {
    setCurrentStageIndex(0);
    setStageResults([]);
    setMisses(0);
    setHintUsed(false);
    setShowHint(false);
  }, []);

  const getResult = useCallback((): ChallengeResult => {
    return stageResults.reduce((acc, result) => {
      const totalMisses = acc.totalMisses + result.misses;
      const totalHints = acc.totalHints + (result.hintUsed ? 1 : 0);
      const allStagesCleared = acc.allStagesCleared && result.passed;
      const failedStages = result.passed ? acc.failedStages : [...acc.failedStages, result.stageIndex + 1];
      
      return {
        stages: stageResults,
        totalMisses,
        totalHints,
        isPerfectRun: allStagesCleared && totalMisses === 0 && totalHints === 0,
        allStagesCleared,
        failedStages,
      };
    }, {
      stages: stageResults,
      totalMisses: 0,
      totalHints: 0,
      isPerfectRun: false,
      allStagesCleared: true,
      failedStages: [],
    });
  }, [stageResults]);

  return (
    <ChallengeContext.Provider
      value={{
        stages,
        currentStageIndex,
        stageResults,
        misses,
        hintUsed,
        showHint,
        setShowHint,
        setHintUsed,
        incrementMiss,
        handleCorrectAnswer,
        handleStageComplete,
        resetChallenge,
        getResult,
      }}
    >
      {children}
    </ChallengeContext.Provider>
  );
};

export const useChallenge = (): ChallengeContextType => {
  const context = useContext(ChallengeContext);
  if (!context) {
    throw new Error('useChallenge must be used within ChallengeProvider');
  }
  return context;
};
