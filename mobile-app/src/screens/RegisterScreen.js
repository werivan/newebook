import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function RegisterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro</Text>
      <Text style={styles.caption}>Crea una cuenta para sincronizar progreso y preferencias.</Text>

      <TextInput style={styles.input} placeholder="Nombre visible" placeholderTextColor="#94a3b8" />
      <TextInput style={styles.input} placeholder="Email" autoCapitalize="none" placeholderTextColor="#94a3b8" />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry placeholderTextColor="#94a3b8" />

      <TouchableOpacity style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Crear cuenta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  title: { fontSize: 24, fontWeight: "800", color: "#0f172a" },
  caption: { color: "#475569", marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    backgroundColor: "#f8fafc",
  },
  primaryButton: {
    marginTop: 6,
    backgroundColor: "#16a34a",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
