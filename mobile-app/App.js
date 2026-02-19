import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import HomeScreen from "./src/screens/HomeScreen";
import ReaderScreen from "./src/screens/ReaderScreen";
import FeedbackModal from "./src/screens/FeedbackModal";

const SCREEN_KEYS = ["Login", "Register", "Home", "Reader", "Feedback"];

const SCREEN_COMPONENTS = {
  Login: LoginScreen,
  Register: RegisterScreen,
  Home: HomeScreen,
  Reader: ReaderScreen,
  Feedback: FeedbackModal,
};

export default function App() {
  const [screen, setScreen] = useState("Login");
  const ActiveScreen = useMemo(() => SCREEN_COMPONENTS[screen], [screen]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundBlobTop} />
      <View style={styles.backgroundBlobBottom} />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerCard}>
          <Text style={styles.title}>newEbooks</Text>
          <Text style={styles.subtitle}>Lector narrativo multimedia inmersivo</Text>
        </View>

        <View style={styles.navRow}>
          {SCREEN_KEYS.map((key) => {
            const active = screen === key;
            return (
              <TouchableOpacity
                key={key}
                onPress={() => setScreen(key)}
                style={[styles.navButton, active ? styles.navButtonActive : null]}
              >
                <Text style={[styles.navButtonText, active ? styles.navButtonTextActive : null]}>
                  {key}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.screenCard}>
          <ActiveScreen />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 14,
  },
  backgroundBlobTop: {
    position: "absolute",
    top: -110,
    right: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#dbeafe",
  },
  backgroundBlobBottom: {
    position: "absolute",
    bottom: -120,
    left: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "#fee2e2",
  },
  headerCard: {
    backgroundColor: "#0f172a",
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 18,
    shadowColor: "#0f172a",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#f8fafc",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#cbd5e1",
  },
  navRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  navButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#ffffff",
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  navButtonActive: {
    borderColor: "#0ea5e9",
    backgroundColor: "#0ea5e9",
  },
  navButtonText: {
    color: "#0f172a",
    fontWeight: "700",
  },
  navButtonTextActive: {
    color: "#ffffff",
  },
  screenCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    minHeight: 420,
    shadowColor: "#334155",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
});
