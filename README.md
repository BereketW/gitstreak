# Phoenix Dashboard

This is a commit streak dashboard application built with React Native, Expo, and NativeWind.

## Features

- **Streak Tracking**:Visualize your coding streak and daily goals.
- **Activity Timeline**: View your recent commits and PRs.
- **Repository Management**: Track active repositories.
- **Pull Requests**: Manage your pull requests efficiently.
- **Dark Mode**: Fully supported dark mode UI.

## Project Structure

- `app/`: Contains the Expo Router file-based navigation.
  - `(tabs)/`: The main tab navigation (Dashboard, Repos, Timeline, PRs).
  - `index.tsx`: The login/onboarding screen.
  - `new-pr.tsx`: The modal screen for creating new PRs.
- `components/`: Reusable UI components.
- `constants/`: App constants and configuration.
- `assets/`: Images and other assets.

## Running the App

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Scan the QR code with Expo Go app on your phone.
