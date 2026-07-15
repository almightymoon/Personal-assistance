# Personal Life Co-Pilot

A single-user, Android-focused personal assistant app built with React Native (Expo).
Local-first: all data is stored on-device, with no backend server required.

## Current Status

**Live:** Manual Balance Ledger — add/remove balance entries with a reason, view running
balance, and browse/delete transaction history. All data persists locally via
`@react-native-async-storage/async-storage`.

**Planned** (see the Home tab in-app, and `PRD.md` for full detail): smart email/calendar
alerts, AI tool usage tracking, phone activity summaries, health/movement tracking,
in-app priority "call" alerts, auto-generated timetable, adaptive skill-learning path,
freelance/productivity assistant, and daily recap with streaks.

## Tech Stack

- **React Native + Expo** (TypeScript)
- **React Navigation** (bottom tabs)
- **AsyncStorage** for local, on-device persistence
- No backend server — fully local-first for a single user

## Project Structure

```
App.tsx                     # Entry point, renders navigation
src/
  navigation/                # Bottom tab navigator
  screens/
    HomeScreen.tsx            # Dashboard / roadmap overview
    LedgerScreen.tsx          # Manual balance add/remove + reason tracker (LIVE)
    SettingsScreen.tsx        # Data reset, local-only data notice
  components/
    TransactionItem.tsx       # Single ledger row (list item)
  storage/
    ledgerStorage.ts          # AsyncStorage read/write/summary logic
  types/
    ledger.ts                 # Transaction & summary types
```

## Getting Started

```bash
npm install
npm start          # opens Expo dev tools
npm run android    # run on an Android device/emulator (requires Android Studio/SDK or Expo Go app)
```

To test quickly without Android Studio: install the **Expo Go** app on your Android
phone from the Play Store, then scan the QR code shown by `npm start`.

## Building an installable APK

This project currently runs via Expo Go for development. To produce a standalone
`.apk` you can install directly on your phone:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

This uses Expo's free EAS Build service to compile a real APK in the cloud —
no local Android SDK required. The build link EAS gives you can be downloaded
directly to your phone.

## Roadmap / Decisions

See `PRD.md` for the full product requirements document, feasibility notes, and the
decisions log (single-user, Android-only, local-first, manual ledger instead of bank
SMS/email parsing, streaks starting day one, in-app full-screen call-style alerts).
