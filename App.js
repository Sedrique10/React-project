// ============================================================
// App.js
// C'est le point d'entrée de l'application.
// React Native (et Expo) cherche toujours ce fichier en premier.
//
// Ce qu'on apprend ici :
//   - NavigationContainer : enveloppe obligatoire pour React Navigation
//   - La structure d'une application React Native
//   - SafeAreaProvider pour gérer les encoches (notch)
// ============================================================

import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";

// On importe notre navigateur principal
import MainTabs from "./src/navigation/MainTabs";

// --- Composant principal App ---
// C'est le composant racine de toute l'application.
// Il est rendu par Expo comme premier composant.
export default function App() {
  return (
    // SafeAreaProvider gère les zones sécurisées de l'écran
    // (évite que le contenu passe derrière la barre de statut ou l'encoche)
    <SafeAreaProvider>
      {/* NavigationContainer est OBLIGATOIRE pour React Navigation.
          Il doit envelopper toute l'application et maintient
          l'état de navigation (quel écran est affiché, historique, etc.) */}
      <NavigationContainer>
        {/* On affiche notre navigateur à onglets */}
        <MainTabs />
      </NavigationContainer>

      {/* StatusBar configure la barre de statut du téléphone
          style="dark" = icônes sombres (heure, batterie, etc.) */}
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
