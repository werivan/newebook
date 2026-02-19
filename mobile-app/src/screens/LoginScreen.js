import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acceso</Text>
      <Text style={styles.caption}>Ingresa para continuar tu lectura donde la dejaste.</Text>

      <TextInput style={styles.input} placeholder="Email" autoCapitalize="none" placeholderTextColor="#94a3b8" />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry placeholderTextColor="#94a3b8" />

      <TouchableOpacity style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Iniciar sesion</Text>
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
    backgroundColor: "#0ea5e9",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
