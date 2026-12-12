# MuscleAtlas (Android Fitness App)

An interactive anatomy-based gym and fitness Android app built with Expo and React Native.

## Features
- **Interactive Human Body Structure (Front & Back Views):** Tap directly on any muscle group (`Chest`, `Shoulders`, `Biceps`, `Forearms`, `Abs`, `Obliques`, `Quadriceps`, `Calves`, `Traps`, `Lats & Upper Back`, `Triceps`, `Lower Back`, `Glutes`, `Hamstrings`) or use the quick-select muscle pills.
- **Looping Exercise GIF Demonstrations:** Every exercise card displays an offline looping animated GIF (`assets/gifs/*.gif`) showing how the movement is performed.
- **Form Descriptions & Coaching Cues:** Each GIF includes step-by-step form instructions, target sets/reps, equipment, difficulty, and coaching cues directly below it.

## Project Structure
- `App.tsx` — Main screen with Front/Back view switcher, interactive anatomy card, and quick-select bar.
- `src/components/HumanAnatomySvg.tsx` — Vector anatomical human body with clickable muscle paths.
- `src/components/ExerciseModal.tsx` — Bottom-sheet exercise list displaying looping GIFs and descriptions.
- `src/data/exercises.ts` — 14 muscle groups and exercise catalog mapped to local GIF assets.
- `assets/gifs/` — 32 looping exercise demonstration GIFs.

## Running on Android
1. Install **Expo Go** on your Android device (or set up Android Studio / Android SDK for a local native build).
2. From `muscle-atlas-android`:
   ```powershell
   npx.cmd expo start
   ```
3. Scan the QR code with Expo Go on your Android phone, or run `npx.cmd expo start --web` to preview in your browser.
4. To build a standalone Android APK/AAB in the cloud without installing Android Studio locally:
   ```powershell
   npx.cmd eas-cli build -p android
   ```
