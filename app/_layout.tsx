import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* The (tabs) group — renders the bottom tab navigator */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      {/* task-detail is a full-screen stack screen outside the tabs */}
      <Stack.Screen
        name="task-detail"
        options={{
          title: 'Task Detail',
          headerStyle: { backgroundColor: '#0A0A0A' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
          headerShadowVisible: false,
          headerBackTitle: '',
        }}
      />
    </Stack>
  );
}
