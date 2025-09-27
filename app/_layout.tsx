import React, { useMemo } from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Text, View } from "react-native";

const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL;

export default function RootLayout() {
  if (!convexUrl) {
    // Render a friendly screen instead of crashing Metro when the env var is missing.
    return (
      <SafeAreaProvider>
        <StatusBar style="light" backgroundColor="transparent" translucent />
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 16 }}>
          <Text style={{ fontSize: 16, textAlign: "center" }}>
            Missing EXPO_PUBLIC_CONVEX_URL. Start Convex locally in another terminal with
            {"\n"}
            npm run dev
            {"\n"}
            This will populate .env.local. Then restart Expo (try: expo start -c).
          </Text>
        </View>
      </SafeAreaProvider>
    );
  }

  const convex = useMemo(
    () =>
      new ConvexReactClient(convexUrl, {
        unsavedChangesWarning: false,
      }),
    [convexUrl]
  );

  return (
    <SafeAreaProvider>
      <ConvexProvider client={convex}>
        <StatusBar style="light" backgroundColor="transparent" translucent />
        <Stack screenOptions={{ headerShown: false }} />
      </ConvexProvider>
    </SafeAreaProvider>
  );
}
