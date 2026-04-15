# GreenGlobe

GreenGlobe is a React Native (Expo) app focused on responsible e-waste disposal. Users can sign in using phone OTP (Supabase), select e-waste item types and quantities, estimate total weight, and check rewards/pricing and eligibility.

## Features

- Phone OTP authentication (Supabase)
- E-waste item catalog with search
- Quantity selection with automatic weight calculation
- Reward / pricing check based on total weight

## Tech stack

- Expo + React Native
- React Navigation
- Supabase (auth + backend)

## Getting started

### Prerequisites

- Node.js + npm/yarn
- Expo CLI (or use `npx expo`)
- iOS Simulator (Xcode) or Android Emulator (Android Studio), or a physical device with Expo Go

### Install

```bash
npm install
```

### Run

```bash
npm run start
```

Then choose a platform:

```bash
npm run ios
# or
npm run android
```

## Notes

- OTP delivery depends on your Supabase SMS provider configuration (e.g., Twilio) and any account restrictions (trial/verified numbers, geo permissions, rate limits).

