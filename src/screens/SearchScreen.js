// ============================================================
// SearchScreen.js
// Écran de recherche simplifié.
// Ce qu'on apprend ici :
//   - TextInput pour les champs de saisie
//   - useState pour gérer la valeur du champ de recherche
//   - FlatList avec numColumns pour la grille de photos
//   - Dimensions pour des tailles responsives
// ============================================================

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;
// Chaque image occupe la moitié de l'écran (2 colonnes)
const itemSize = screenWidth / 2 - 1;

// Données de la grille de recherche (photos aléatoires)
const explorePosts = [
  { id: "e1", uri: "https://picsum.photos/seed/e1/400/400" },
  { id: "e2", uri: "https://picsum.photos/seed/e2/400/400" },
  { id: "e3", uri: "https://picsum.photos/seed/e3/400/400" },
  { id: "e4", uri: "https://picsum.photos/seed/e4/400/400" },
  { id: "e5", uri: "https://picsum.photos/seed/e5/400/400" },
  { id: "e6", uri: "https://picsum.photos/seed/e6/400/400" },
  { id: "e7", uri: "https://picsum.photos/seed/e7/400/400" },
  { id: "e8", uri: "https://picsum.photos/seed/e8/400/400" },
  { id: "e9", uri: "https://picsum.photos/seed/e9/400/400" },
  { id: "e10", uri: "https://picsum.photos/seed/e10/400/400" },
  { id: "e11", uri: "https://picsum.photos/seed/e11/400/400" },
  { id: "e12", uri: "https://picsum.photos/seed/e12/400/400" },
];

function SearchScreen() {
  // useState pour gérer la valeur du champ de recherche
  const [searchText, setSearchText] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {/* Barre de recherche */}
      <View style={styles.searchBar}>
        <View style={[styles.searchInput, isFocused && styles.searchInputFocused]}>
          <Ionicons name="search" size={16} color="#8e8e8e" />
          <TextInput
            style={styles.textInput}
            placeholder="Rechercher"
            placeholderTextColor="#8e8e8e"
            value={searchText}
            onChangeText={setSearchText}       // Met à jour searchText à chaque frappe
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          {/* Afficher le bouton X seulement si du texte est saisi */}
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText("")}>
              <Ionicons name="close-circle" size={16} color="#8e8e8e" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Grille d'exploration */}
      <FlatList
        data={explorePosts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <Image source={{ uri: item.uri }} style={styles.gridImage} />
          </TouchableOpacity>
        )}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  searchBar: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },
  searchInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#efefef",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInputFocused: {
    borderWidth: 1,
    borderColor: "#0095f6",
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: "#262626",
  },
  row: {
    gap: 2,
    marginBottom: 2,
  },
  gridImage: {
    width: itemSize,
    height: itemSize,
  },
});

export default SearchScreen;
