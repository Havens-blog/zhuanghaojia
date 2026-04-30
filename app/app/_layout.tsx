import { Stack } from 'expo-router';

const SENTRY_DSN = process.env.EXPO_PUBLIC_SENTRY_DSN || '';

if (SENTRY_DSN) {
  try {
    const Sentry = require('@sentry/react-native');
    Sentry.init({
      dsn: SENTRY_DSN,
      tracesSampleRate: 0.1,
    });
  } catch {
    // Sentry not installed — skip initialization
  }
}

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {/* Tabs */}
      <Stack.Screen name="(tabs)" />

      {/* Auth */}
      <Stack.Screen name="login" />

      {/* Render flow (R2-R6) */}
      <Stack.Screen name="render-upload" />
      <Stack.Screen name="render-style" />
      <Stack.Screen name="render-generating" />
      <Stack.Screen name="render-results" />
      <Stack.Screen name="render-detail" />

      {/* Quote review flow */}
      <Stack.Screen name="quote-upload" />
      <Stack.Screen name="quote-analyzing" />
      <Stack.Screen name="quote-result" />
      <Stack.Screen name="quote-compare" />

      {/* Contract flow */}
      <Stack.Screen name="contract-upload" />
      <Stack.Screen name="contract-result" />

      {/* Material */}
      <Stack.Screen name="material-search" />

      {/* Construction */}
      <Stack.Screen name="ai-inspection" />

      {/* Other tools */}
      <Stack.Screen name="case-detail" />
      <Stack.Screen name="budget" />
      <Stack.Screen name="enterprise" />
    </Stack>
  );
}
