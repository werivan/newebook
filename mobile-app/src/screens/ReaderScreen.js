import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function ReaderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reader</Text>
      <Text style={styles.text}>Base del lector. Aqui se integraran swipe horizontal, scroll por pagina y orquestador multimedia.</Text>

      <View style={styles.statusBar}>
        <Text style={styles.statusTitle}>Estado multimedia</Text>
        <Text style={styles.statusItem}>VideoEngine: pendiente</Text>
        <Text style={styles.statusItem}>NarrativeAudioEngine: pendiente</Text>
        <Text style={styles.statusItem}>ClipAudioEngine: pendiente</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10 },
  title: { fontSize: 24, fontWeight: "800", color: "#0f172a" },
  text: { color: "#475569" },
  statusBar: {
    marginTop: 8,
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#111827",
  },
  statusTitle: {
    color: "#f9fafb",
    fontWeight: "700",
    marginBottom: 8,
  },
  statusItem: {
    color: "#d1d5db",
    marginBottom: 4,
  },
});
