export interface ChallengeStage {
  prompt: string;
  answer: string;
  hint: string;
}

export interface ChallengeData {
  stages: ChallengeStage[];
}

export interface StageResult {
  stageIndex: number;
  passed: boolean;
  misses: number;
  hintUsed: boolean;
}

export interface ChallengeResult {
  stages: StageResult[];
  totalMisses: number;
  totalHints: number;
  isPerfectRun: boolean;
  allStagesCleared: boolean;
  failedStages: number[];
}
