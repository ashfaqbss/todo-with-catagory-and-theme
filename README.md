# Advanced React Native Todo App

A professional, feature-rich Todo application built with React Native and TypeScript, demonstrating best practices in state management, theming, and persistence.

## Features

- **Advanced Theming System**: 
  - support for **Dark Mode** and **Light Mode** (syncs with system or manual toggle).
  - **Global Brand Color**: Users can select a primary color that updates the UI instantly across the entire app.
  
- **State Management**:
  - Powered by **Zustand** for efficient, boilerplate-free state management.
  - **Persistence**: Todos and user preferences (Theme, Color) are automatically saved using `AsyncStorage`.

- **UI/UX**:
  - Clean, modern interface.
  - Reusable, strongly-typed components (`ThemedView`, `ThemedText`, `Button`, `Input`).
  - Smooth Navigation using React Navigation Native Stack.

## Tech Stack

- **Framework**: React Native (0.73+)
- **Language**: TypeScript
- **Navigation**: React Navigation 6
- **State**: Zustand
- **Storage**: AsyncStorage
- **Icons**: React Native Vector Icons (Optional/integrated)

## Project Structure

```
src/
├── components/   # Reusable UI components (ThemedView, Button, etc.)
├── constants/    # App constants (Colors, Theme presets)
├── context/      # React Context (ThemeContext)
├── hooks/        # Custom hooks (useTheme)
├── navigation/   # Navigation setup (AppNavigator)
├── screens/      # Application Screens (Home, Settings)
├── store/        # State stores (todoStore)
└── utils/        # Helper functions (storage)
```

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run on Android**:
   ```bash
   npm run android
   ```

3. **Run on iOS**:
   ```bash
   npm run ios
   ```

## Customization

You can add more theme presets in `src/constants/theme.ts`.
