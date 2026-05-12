// ============================================================
// StoriesBar.js
// Ce composant affiche la barre de stories horizontale
// que l'on voit en haut du fil d'actualité Instagram.
//
// Ce qu'on apprend ici :
//   - ScrollView horizontal
//   - Affichage de listes avec .map()
//   - Props : on reçoit "stories" depuis le parent
//   - StyleSheet et Flexbox
// ============================================================

import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

// --- Le composant StoriesBar ---
// Il reçoit une prop "stories" : c'est le tableau des stories
// passé depuis HomeScreen.js
function StoriesBar({ stories }) {
  return (
    // ScrollView avec horizontal={true} permet de scroller
    // de gauche à droite (comme sur Instagram)
    // showsHorizontalScrollIndicator={false} cache la barre de défilement
    <ScrollView
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* On parcourt le tableau stories avec .map()
          Chaque story devient un élément dans le ScrollView */}
      {stories.map((story) => (
        // TouchableOpacity rend l'élément cliquable
        // key={story.id} est obligatoire pour les listes en React
        <TouchableOpacity key={story.id} style={styles.storyItem}>
          {/* Cadre circulaire autour de l'avatar
              Si c'est la story de l'utilisateur (isOwn), on affiche
              un cadre gris au lieu du dégradé coloré */}
          <View
            style={[
              styles.storyRing,
              story.isOwn ? styles.ownRing : styles.othersRing,
            ]}
          >
            {/* Photo de profil ronde */}
            <Image source={{ uri: story.avatar }} style={styles.avatar} />

            {/* Si c'est la story de l'utilisateur, on affiche le "+" */}
            {story.isOwn && (
              <View style={styles.addButton}>
                <Text style={styles.addButtonText}>+</Text>
              </View>
            )}
          </View>

          {/* Pseudo affiché sous l'avatar */}
          <Text style={styles.username} numberOfLines={1}>
            {story.username}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

// --- Les styles ---
const styles = StyleSheet.create({
  // Conteneur principal du ScrollView
  container: {
    backgroundColor: "#fff",
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },

  // Padding interne du ScrollView (les éléments à l'intérieur)
  contentContainer: {
    paddingVertical: 10,
    paddingHorizontal: 5,
  },

  // Chaque story (avatar + pseudo)
  storyItem: {
    alignItems: "center", // Centre le contenu horizontalement
    marginHorizontal: 8,  // Espace entre chaque story
    width: 70,            // Largeur fixe pour chaque story
  },

  // Cercle de couleur autour de l'avatar (le "ring")
  storyRing: {
    width: 68,
    height: 68,
    borderRadius: 34,     // La moitié de width/height = cercle parfait
    padding: 2,           // Espace entre le ring et l'image
    justifyContent: "center",
    alignItems: "center",
  },

  // Ring coloré pour les stories des autres (rose/orange comme Instagram)
  othersRing: {
    borderWidth: 2,
    borderColor: "#e1306c", // Rose Instagram
  },

  // Ring gris pour la propre story de l'utilisateur
  ownRing: {
    borderWidth: 2,
    borderColor: "#dbdbdb", // Gris clair
  },

  // L'image de profil circulaire
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30, // Rond parfait
    borderWidth: 2,
    borderColor: "#fff", // Bordure blanche pour séparer du ring
  },

  // Le bouton "+" bleu sur la story de l'utilisateur
  addButton: {
    position: "absolute",  // Positionné par-dessus l'avatar
    bottom: 0,
    right: 0,
    backgroundColor: "#0095f6", // Bleu Instagram
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#fff",
  },

  // Le "+" blanc dans le bouton
  addButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    lineHeight: 16,
  },

  // Le pseudo sous l'avatar
  username: {
    fontSize: 11,
    color: "#262626",
    marginTop: 4,
    textAlign: "center",
    maxWidth: 70,
  },
});

export default StoriesBar;
