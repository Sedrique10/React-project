// ============================================================
// ProfileScreen.js
// Cet écran affiche le profil de l'utilisateur connecté.
// Il ressemble à la page profil d'Instagram.
//
// Ce qu'on apprend ici :
//   - FlatList avec numColumns pour créer une grille (3 colonnes)
//   - Importer et utiliser un objet depuis mockData.js
//   - Affichage de statistiques (posts, followers, following)
//   - Composition d'éléments avec Flexbox
// ============================================================

import React from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// On importe l'utilisateur courant depuis mockData.js
import { currentUser } from "../data/mockData";

// Largeur de l'écran pour calculer la taille de chaque photo de grille
const screenWidth = Dimensions.get("window").width;
// Chaque photo occupe 1/3 de la largeur (3 colonnes)
// -2 pour tenir compte des petits espaces entre les photos
const photoSize = screenWidth / 3 - 1;

function ProfileScreen() {
  // --- En-tête du profil ---
  // Cette fonction retourne le JSX de la partie haute du profil
  // (avatar, stats, bio, boutons).
  // Elle est utilisée dans ListHeaderComponent de FlatList.
  function renderProfileHeader() {
    return (
      <View>
        {/* ===== BARRE DU HAUT ===== */}
        <View style={styles.topBar}>
          {/* Pseudo en haut avec icône cadenas */}
          <View style={styles.usernameRow}>
            <Ionicons name="lock-closed-outline" size={14} color="#262626" />
            <Text style={styles.topUsername}>{currentUser.username}</Text>
          </View>

          {/* Icône menu hamburger à droite */}
          <TouchableOpacity>
            <Ionicons name="menu-outline" size={26} color="#262626" />
          </TouchableOpacity>
        </View>

        {/* ===== SECTION AVATAR + STATISTIQUES ===== */}
        <View style={styles.profileSection}>
          {/* Photo de profil */}
          <Image
            source={{ uri: currentUser.avatar }}
            style={styles.profileAvatar}
          />

          {/* Statistiques : posts, followers, following */}
          <View style={styles.statsContainer}>
            {/* Chaque stat est un composant StatItem */}
            <StatItem value={currentUser.posts} label="Publications" />
            <StatItem value={currentUser.followers} label="Abonnés" />
            <StatItem value={currentUser.following} label="Abonnements" />
          </View>
        </View>

        {/* ===== BIO ===== */}
        <View style={styles.bioSection}>
          <Text style={styles.fullName}>{currentUser.fullName}</Text>
          <Text style={styles.bioText}>{currentUser.bio}</Text>
        </View>

        {/* ===== BOUTONS D'ACTION ===== */}
        <View style={styles.actionButtons}>
          {/* Bouton "Modifier le profil" */}
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Modifier le profil</Text>
          </TouchableOpacity>

          {/* Bouton "Partager le profil" */}
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Partager le profil</Text>
          </TouchableOpacity>

          {/* Bouton "Découvrir des personnes" (icône) */}
          <TouchableOpacity style={styles.discoverButton}>
            <Ionicons name="person-add-outline" size={16} color="#262626" />
          </TouchableOpacity>
        </View>

        {/* ===== ONGLETS (grille / IGTV / tagué) ===== */}
        <View style={styles.tabsRow}>
          {/* Onglet actif : la grille de photos */}
          <TouchableOpacity style={[styles.tab, styles.activeTab]}>
            <Ionicons name="grid-outline" size={22} color="#262626" />
          </TouchableOpacity>

          {/* Onglet inactif */}
          <TouchableOpacity style={styles.tab}>
            <Ionicons name="play-outline" size={22} color="#8e8e8e" />
          </TouchableOpacity>

          {/* Onglet inactif */}
          <TouchableOpacity style={styles.tab}>
            <Ionicons name="pricetag-outline" size={22} color="#8e8e8e" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // --- Rendu de chaque photo dans la grille ---
  // Cette fonction est appelée par FlatList pour chaque photo
  function renderPhoto({ item }) {
    return (
      <TouchableOpacity>
        <Image source={{ uri: item }} style={styles.gridPhoto} />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {/* FlatList avec numColumns={3} crée une grille à 3 colonnes.
          Les photos sont les éléments du tableau currentUser.profilePhotos.

          On utilise .map() pour transformer le tableau de strings (URLs)
          en objets avec un "id" et une "uri", car FlatList a besoin
          que keyExtractor puisse retourner un identifiant unique. */}
      <FlatList
        data={currentUser.profilePhotos.map((uri, index) => ({
          id: `photo_${index}`,
          uri: uri,
        }))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renderPhoto({ item: item.uri })}
        numColumns={3}          // 3 colonnes pour la grille
        ListHeaderComponent={renderProfileHeader}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row} // Style appliqué à chaque ligne
      />
    </View>
  );
}

// --- Sous-composant StatItem ---
// Affiche une statistique (valeur + label) dans la section profil.
// C'est un bon exemple de composant réutilisable avec des props.
function StatItem({ value, label }) {
  return (
    <View style={styles.statItem}>
      {/* La valeur (ex: 27) en gras */}
      <Text style={styles.statValue}>{value}</Text>
      {/* Le label (ex: "Publications") en dessous */}
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// --- Les styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // Barre du haut
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },

  // Ligne avec cadenas + pseudo
  usernameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  // Pseudo en haut de l'écran
  topUsername: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#262626",
    marginLeft: 4,
  },

  // Section avatar + stats
  profileSection: {
    flexDirection: "row",     // Côte à côte
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 15,
  },

  // Grande photo de profil ronde
  profileAvatar: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 1,
    borderColor: "#dbdbdb",
  },

  // Conteneur des 3 statistiques
  statsContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    marginLeft: 15,
  },

  // Chaque bloc de stat (valeur + label)
  statItem: {
    alignItems: "center",
  },

  // Nombre en gras (ex: 342)
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#262626",
  },

  // Label sous le nombre (ex: "Abonnés")
  statLabel: {
    fontSize: 12,
    color: "#262626",
    textAlign: "center",
  },

  // Section bio (nom + description)
  bioSection: {
    paddingHorizontal: 15,
    marginBottom: 12,
  },

  // Nom complet en gras
  fullName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#262626",
    marginBottom: 4,
  },

  // Texte de la bio
  bioText: {
    fontSize: 14,
    color: "#262626",
    lineHeight: 18,
  },

  // Conteneur des boutons d'action
  actionButtons: {
    flexDirection: "row",
    paddingHorizontal: 12,
    marginBottom: 12,
    gap: 8,
  },

  // Bouton gris (Modifier / Partager)
  editButton: {
    flex: 1,
    backgroundColor: "#efefef",
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  // Texte dans le bouton gris
  editButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#262626",
  },

  // Bouton icône "découvrir"
  discoverButton: {
    backgroundColor: "#efefef",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  // Barre d'onglets (grille/reels/tagué)
  tabsRow: {
    flexDirection: "row",
    borderTopWidth: 0.5,
    borderTopColor: "#dbdbdb",
  },

  // Chaque onglet
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
  },

  // Onglet actif : barre noire au-dessus
  activeTab: {
    borderTopWidth: 1.5,
    borderTopColor: "#262626",
  },

  // Ligne de photos dans la grille
  row: {
    gap: 1.5,
    marginBottom: 1.5,
  },

  // Chaque photo dans la grille
  gridPhoto: {
    width: photoSize,
    height: photoSize,
  },
});

export default ProfileScreen;
