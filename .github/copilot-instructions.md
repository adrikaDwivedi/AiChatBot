# Repo-specific guidance for AI coding agents

This document gives focused, actionable guidance for an AI coding agent working in this repository (React Native + Expo). Keep instructions specific and reference concrete files so the agent becomes productive quickly.

## Big picture
- This is an Expo-based React Native app (SDK ~54) that uses the managed/native dev-client workflow. App entry: `index.js` -> `App.js` which configures a `createNativeStackNavigator` with screens in the `Screens/` folder.
- UI is split into `Screens/` (pages) and `Components/` (reusable pieces). Example: `Screens/HomeScreen.js` imports `Components/Greetings.js`.
- Native platforms (Android/iOS) are present under `android/` and `ios/` but most JS work happens through Expo CLI and Metro.

## Key files and locations (inspect these first)
- `package.json` — run scripts and main entry. (scripts: `start`, `android`, `ios`, `web`)
- `App.js` — app-level navigator and top-level screen registration.
- `index.js` — Expo `registerRootComponent` entry.
- `Screens/` — main screens (e.g. `HomeScreen.js`, `LoginPage.js`, `SignupPage.js`).
- `Components/` — smaller UI components (e.g. `Greetings.js`).
- `android/app/build.gradle` and `ios/Podfile` — native build configuration; these are Expo-aware and should be edited cautiously.
- `app.json` — minimal Expo config present.

## Build / run / debugging (explicit commands)
- Start dev client (Metro): `npm run start` (runs `expo start --dev-client`).
- Build & run on Android device/emulator: `npm run android` (runs `expo run:android`).
- Build & run on iOS simulator/device: `npm run ios` (runs `expo run:ios`).
- Web: `npm run web` (runs `expo start --web`).

Notes: these scripts use the Expo dev-client flow; changes to native code (in `android/` or `ios/`) usually require rebuilding the native app (re-running `expo run:android` / `expo run:ios`).

## Project-specific conventions & patterns
- File naming: components and screens use PascalCase `.js` modules with a default export (e.g. `export default Greetings`).
- Navigation: `App.js` uses `@react-navigation/native` and `@react-navigation/native-stack`; add new screens by importing and adding a `Stack.Screen` entry.
- Styling: inline and `StyleSheet.create` are both used (see `Components/Greetings.js` and `Screens/HomeScreen.js`). Follow existing pattern for small components.
- No TypeScript present — generate JS only unless asked to convert the project.

## Native / integration notes
- Android uses debug keystore in `android/app/build.gradle` and standard Expo bundling. Be careful with `build.gradle` edits; consult Expo docs when changing autolinking or bundle commands.
- iOS `Podfile` uses `use_expo_modules!` and autolinking. CocoaPods changes require running `pod install` in `ios/` (macOS only).

## Helpful examples (what to change and where)
- Add a new screen: create `Screens/MyScreen.js`, export default a React component, then import and add to `App.js`'s navigator.
- Add a shared component: place in `Components/`, default export, then import in a screen (example: `Components/Greetings.js` -> `Screens/HomeScreen.js`).
- Add native dependency: update `package.json` -> `npm install` -> run appropriate `expo run:...` to rebuild native app.

## Tests, linting, CI
- There are no test or lint scripts present in `package.json`. Do not assume a test harness exists; propose additions before adding tests.

## When to ask the maintainer
- If you need to change native Gradle or Podfile settings, ask: maintainers expect Expo-managed behavior and may reject changes that break `expo` bundling.
- Confirm preferred formatting / lint rules before mass reformatting (no ESLint/Prettier config present).

## Short checklist for PRs
- Keep changes limited to JS unless native change is required. Mention why native changes are necessary.
- Update `App.js` only for navigation or global wiring—keep screen logic inside `Screens/`.
- Add small, focused commits and a short PR summary explaining the intent and manual verification steps (how to run the app and which screen to open).

---
If any of these areas need more detail (e.g., full native rebuild steps, sample PR descriptions, or coding style rules), say which one and I'll expand the instructions and examples.
