# PenPay

A React Native remittance app prototype built with Expo and TypeScript. Allows users to send money (in USD) to recipients in Kenya, Nigeria, Tanzania, and Uganda, with live currency conversion.

## Features

- Recipient entry with first/last name validation
- Country selection (Kenya, Nigeria, Tanzania, Uganda) with per-country phone validation
- USD amount input (whole numbers only, max $1,000,000)
- Live currency conversion using [Open Exchange Rates](https://openexchangerates.org) API
- Converted amount displayed in local currency (KES, NGN, TZS, UGX)
- Send confirmation with transaction summary

## Getting Started

### Prerequisites

- Node.js (v18+)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- iOS Simulator, Android Emulator, or [Expo Go](https://expo.dev/go) on a physical device

### Setup

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root with your Open Exchange Rates API key:

   ```
   EXPO_PUBLIC_EXCHANGE_RATES_API_KEY=your_api_key_here
   ```

   You can get a free API key at [openexchangerates.org](https://openexchangerates.org/signup/free).

3. Start the app:

   ```bash
   npx expo start
   ```

   Then press `i` for iOS Simulator, `a` for Android Emulator, or scan the QR code with Expo Go.

### Running Tests

```bash
npm test
```

## Project Structure

```
app/              - Screens and routing (expo-router)
components/       - Reusable UI components
constants/        - Countries, theme colors, API config
hooks/            - Custom React hooks (form state, exchange rates)
services/         - API service layer
types/            - TypeScript type definitions
utils/            - Validation and currency formatting
__tests__/        - Unit tests
```

## Trade-offs and Compromises

- **Simulated send**: The send action uses a mock delay rather than a real API call, since no backend endpoint was specified.
- **No retry UI**: If the exchange rate fetch fails on load, the user sees an error but has no retry button (a page refresh/reload works).
- **Minimal dark mode**: The app supports light and dark themes via the system theme, but some component styles default to the light palette.
- **No component tests**: Unit tests cover validation, currency formatting, and the API service. Component/integration tests with `@testing-library/react-native` were not added due to time constraints.
