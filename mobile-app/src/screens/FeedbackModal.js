import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function FeedbackModal() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Feedback</Text>
      <Text style={styles.text}>Comparte comentarios por pagina para mejorar la experiencia.</Text>

      <TextInput
        multiline
        numberOfLines={6}
        style={styles.textArea}
        placeholder="Escribe tu comentario..."
        placeholderTextColor="#94a3b8"
      />

      <TouchableOpacity style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Enviar feedback</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10 },
  title: { fontSize: 24, fontWeight: "800", color: "#0f172a" },
  text: { color: "#475569" },
  textArea: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#f8fafc",
    textAlignVertical: "top",
  },
  primaryButton: {
    backgroundColor: "#f97316",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
