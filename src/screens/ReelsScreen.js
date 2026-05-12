// ============================================================
// ReelsScreen.js
// Écran Reels simplifié (placeholder pédagogique).
// Ce qu'on apprend ici :
//   - Écran simple avec un message centré
//   - Utilisation de flex pour centrer du contenu
//   - Bon exemple de composant simple = point d'entrée pour progresser
// ============================================================

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

function ReelsScreen() {
  return (
    <View style={styles.container}>
      {/* Icône centrée */}
      <Ionicons name="play-circle-outline" size={80} color="#8e8e8e" />

      {/* Titre */}
      <Text style={styles.title}>Reels</Text>

      {/* Description */}
      <Text style={styles.subtitle}>
        Les Reels seraient ici dans une vraie app.{"\n"}
        Cet écran est un placeholder pédagogique.
      </Text>

      {/* Conseil pour l'étudiant */}
      <View style={styles.tipBox}>
        <Text style={styles.tipTitle}>💡 Pour aller plus loin :</Text>
        <Text style={styles.tipText}>
          Tu pourrais ajouter ici un ScrollView vertical avec des
          vidéos simulées (images avec une icône play par-dessus).
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",  // Centre verticalement
    alignItems: "center",       // Centre horizontalement
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#262626",
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#8e8e8e",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 30,
  },
  tipBox: {
    backgroundColor: "#f0f8ff",
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#0095f6",
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#262626",
    marginBottom: 6,
  },
  tipText: {
    fontSize: 13,
    color: "#262626",
    lineHeight: 18,
  },
});

export default ReelsScreen;
