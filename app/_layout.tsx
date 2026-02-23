import { Feather } from "@expo/vector-icons";
import * as Font from 'expo-font';
import { Stack } from "expo-router";
import * as SplashScreenExpo from 'expo-splash-screen';
import { useCallback, useEffect, useState } from "react";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SplashScreen } from "../src/components/SplashScreen";
import { useTaskStore } from "../src/store/taskStore";

// Keep native splash visible while JS loads
SplashScreenExpo.preventAutoHideAsync().catch(() => { });

export default function RootLayout() {
  const [resourcesLoaded, setResourcesLoaded] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const loadFromStorage = useTaskStore((s) => s.loadFromStorage);

  // Load resources in background
  useEffect(() => {
    async function prepare() {
      try {
        await Promise.all([
          Font.loadAsync({ ...Feather.font }),
          loadFromStorage(),
        ]);
      } catch (e) {
        console.warn('Error loading resources:', e);
      } finally {
        setResourcesLoaded(true);
      }
    }
    prepare();
  }, []);

  // Hide native splash as soon as our custom one is ready
  const onLayoutRootView = useCallback(async () => {
    if (resourcesLoaded) {
      await SplashScreenExpo.hideAsync();
    }
  }, [resourcesLoaded]);

  // Show nothing until resources load
  if (!resourcesLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }} onLayout={onLayoutRootView}>
      {/* Custom animated splash on top of app */}
      {!splashDone && (
        <SplashScreen onFinish={() => setSplashDone(true)} />
      )}
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  );
}
