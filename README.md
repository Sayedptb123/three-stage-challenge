
# Three-Stage Challenge App

A React Native application featuring a three-stage challenge game where users answer prompts, track misses and hints, and view results.

## 🎮 Features

- **Three sequential stages** with prompts loaded from a JSON file
- **Scoring system**:
  - Maximum 3 wrong attempts per stage
  - One hint available per stage
  - Case-insensitive answer comparison
- **Progress tracking**:
  - Visual miss counter
  - Hint usage indicator
  - Stage progress indicator
- **Result screen** with detailed statistics:
  - Perfect run achievement (no misses, no hints)
  - All stages cleared (any misses or hints)
  - Failed stages display

## 🛠️ Tech Stack

- **React Native** - Cross-platform mobile framework
- **TypeScript** - Type safety
- **React Navigation** - Screen navigation
- **React Context API** - Global state management

## 📁 Project Structure

```
/
├── challengeData.json           # Challenge data source
├── src/
│   ├── components/
│   │   └── AppTextInput.tsx     # Reusable input component
│   ├── context/
│   │   └── ChallengeContext.tsx # State management
│   ├── navigation/
│   │   └── ChallengeNavigator.tsx # Navigation setup
│   ├── screens/
│   │   ├── StartScreen.tsx      # Welcome screen
│   │   ├── ChallengeStageScreen.tsx # Game screen
│   │   └── ResultScreen.tsx     # Results display
│   ├── styles/
│   │   ├── colors.ts            # Color palette
│   │   └── globalStyles.tsx     # Global styles
│   └── types/
│       └── challenge.ts         # TypeScript interfaces
├── App.tsx                      # Entry point
└── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+
- React Native development environment
- Android Studio (for Android) or Xcode (for iOS)

### Installation
```bash
# Install dependencies
npm install

# Run on Android
npm run android

# Run on iOS
npm run ios

# Start Metro bundler
npm start
```

## 📝 Challenge Data

The app loads challenges from `challengeData.json`:

```json
{
  "stages": [
    {
      "prompt": "What is the first letter of the Greek alphabet?",
      "answer": "alpha",
      "hint": "Starts with A"
    }
  ]
}
```

You can modify this file to change the challenges without touching the code.

## 🎯 How to Play

1. Tap "Begin Challenge" to start
2. Read the prompt for each stage
3. Enter your answer
4. Use the hint button if needed (one per stage)
5. Answer correctly to advance
6. After 3 stages, view your results
7. Tap "Play Again" to restart

## 📊 Result Outcomes

- **Perfect Run** 🏆: All stages passed with 0 misses and 0 hints
- **All Stages Cleared** ✅: All stages passed (with any misses or hints)
- **Challenge Failed** ❌: One or more stages failed

## ✅ Requirements Met

- ✅ Three stages displayed sequentially
- ✅ JSON data source with dynamic parsing
- ✅ Prompt, input, Submit, Hint button per stage
- ✅ Auto-advance on correct answer
- ✅ Move on after 3 wrong answers
- ✅ Result screen with outcomes
- ✅ Case-insensitive answer comparison
- ✅ 3 misses max per stage
- ✅ 1 hint max per stage
- ✅ Track total hints and misses
- ✅ Perfect run detection

## 📄 License

MIT License

## 🎓 Assessment Notes

This project was built for a one-hour coding assessment demonstrating:
- React Native development
- State management with Context API
- Navigation implementation
- JSON data integration
- UI/UX design
- TypeScript usage
- Component architecture
