import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Biblioteca</Text>
      <Text style={styles.text}>Aqui apareceran tus ebooks con portada, progreso y acciones rapidas.</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Sincronizacion</Text>
        <Text style={styles.cardText}>Backend conectado con JWT, progreso y feedback listos para integrar UI.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10 },
  title: { fontSize: 24, fontWeight: "800", color: "#0f172a" },
  text: { color: "#475569" },
  card: {
    marginTop: 6,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#bae6fd",
    backgroundColor: "#f0f9ff",
  },
  cardTitle: {
    fontWeight: "700",
    color: "#0c4a6e",
    marginBottom: 4,
  },
  cardText: {
    color: "#0369a1",
  },
});
