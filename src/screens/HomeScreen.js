// ============================================================
// HomeScreen.js
// C'est l'écran principal de l'application (le fil d'actualité).
// Il ressemble au feed principal d'Instagram.
//
// Ce qu'on apprend ici :
//   - FlatList : pour afficher une liste longue efficacement
//   - useEffect : pour simuler un chargement de données
//   - useState : pour gérer les données et le chargement
//   - Composition de composants (StoriesBar + PostCard)
//   - ListHeaderComponent dans FlatList
// ============================================================

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// On importe nos composants créés dans /components
import StoriesBar from "../components/StoriesBar";
import PostCard from "../components/PostCard";

// On importe les données mockées
import { stories, posts } from "../data/mockData";

function HomeScreen() {
  // --- useState ---
  // "isLoading" indique si on est en train de "charger" les données
  // "feedPosts" contiendra la liste des posts à afficher
  const [isLoading, setIsLoading] = useState(true);
  const [feedPosts, setFeedPosts] = useState([]);

  // --- useEffect ---
  // useEffect s'exécute après que le composant s'affiche.
  // Ici, on simule un délai réseau (comme si on appelait une API)
  // avec setTimeout.
  // Le tableau vide [] en 2ème argument signifie :
  //   "exécute cet effet UNE SEULE FOIS, au montage du composant"
  useEffect(() => {
    // On simule 1 seconde de chargement
    setTimeout(() => {
      // Après 1 seconde, on charge les posts et on arrête le loading
      setFeedPosts(posts);
      setIsLoading(false);
    }, 1000);
  }, []); // [] = exécution unique au montage

  // --- En-tête de l'écran (Header Instagram) ---
  // Cette fonction retourne le JSX du header avec le logo et les icônes.
  // On l'utilise dans ListHeaderComponent de FlatList.
  function renderHeader() {
    return (
      <View>
        {/* ===== BARRE DE NAVIGATION DU HAUT ===== */}
        <View style={styles.topBar}>
          {/* Logo "Instagram" stylisé en texte */}
          <Text style={styles.logo}>Instagram</Text>

          {/* Icônes à droite */}
          <View style={styles.topBarIcons}>
            {/* Icône coeur (notifications) */}
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="heart-outline" size={26} color="#262626" />
            </TouchableOpacity>

            {/* Icône message (messagerie) */}
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons
                name="chatbubble-ellipses-outline"
                size={26}
                color="#262626"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* ===== BARRE DES STORIES ===== */}
        {/* On passe "stories" comme prop au composant StoriesBar */}
        <StoriesBar stories={stories} />
      </View>
    );
  }

  // --- Affichage pendant le chargement ---
  // Si isLoading est true, on affiche un spinner à la place du feed
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0095f6" />
        <Text style={styles.loadingText}>Chargement du fil...</Text>
      </View>
    );
  }

  // --- Rendu principal ---
  return (
    <View style={styles.container}>
      {/* StatusBar configure la barre de statut en haut du téléphone */}
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* FlatList affiche une liste longue de manière optimisée.
          Elle ne charge que les éléments visibles à l'écran,
          ce qui est plus performant qu'un ScrollView pour de longues listes.

          Props importantes :
          - data : le tableau de données à afficher
          - keyExtractor : fonction qui retourne un identifiant unique
          - renderItem : fonction qui retourne le JSX pour chaque élément
          - ListHeaderComponent : composant affiché AVANT la liste
          - showsVerticalScrollIndicator : cache la barre de défilement
      */}
      <FlatList
        data={feedPosts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        ListHeaderComponent={renderHeader}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

// --- Les styles ---
const styles = StyleSheet.create({
  // Conteneur principal de l'écran
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // Conteneur du loading spinner
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  // Texte sous le spinner
  loadingText: {
    marginTop: 10,
    color: "#8e8e8e",
    fontSize: 14,
  },

  // Barre du haut avec le logo et les icônes
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
    backgroundColor: "#fff",
  },

  // Logo "Instagram" en texte
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#262626",
    fontStyle: "italic",
  },

  // Groupe d'icônes à droite dans la topBar
  topBarIcons: {
    flexDirection: "row",
    alignItems: "center",
  },

  // Espace autour de chaque icône
  iconButton: {
    marginLeft: 15,
  },
});

export default HomeScreen;
