import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="login" />
      <Stack.Screen name="quote-upload" />
      <Stack.Screen name="quote-analyzing" />
      <Stack.Screen name="quote-result" />
      <Stack.Screen name="quote-compare" />
      <Stack.Screen name="contract-upload" />
      <Stack.Screen name="contract-result" />
      <Stack.Screen name="material-search" />
      <Stack.Screen name="ai-inspection" />
      <Stack.Screen name="case-detail" />
      <Stack.Screen name="budget" />
      <Stack.Screen name="enterprise" />
    </Stack>
  );
}
