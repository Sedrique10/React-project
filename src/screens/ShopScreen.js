// ============================================================
// ShopScreen.js
// Écran Shopping simplifié.
// Ce qu'on apprend ici :
//   - FlatList avec des cartes produits
//   - Affichage d'un badge de prix
//   - Composition de plusieurs éléments dans une carte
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

const screenWidth = Dimensions.get("window").width;

// Données mockées pour les produits
const products = [
  {
    id: "prod_1",
    name: "Veste tendance",
    brand: "Mode & Style",
    price: "89,99 €",
    image: "https://picsum.photos/seed/prod1/400/400",
  },
  {
    id: "prod_2",
    name: "Sneakers classiques",
    brand: "Urban Kicks",
    price: "129,00 €",
    image: "https://picsum.photos/seed/prod2/400/400",
  },
  {
    id: "prod_3",
    name: "Sac à main cuir",
    brand: "Luxe & Co",
    price: "199,50 €",
    image: "https://picsum.photos/seed/prod3/400/400",
  },
  {
    id: "prod_4",
    name: "Montre minimaliste",
    brand: "Tempo Watch",
    price: "245,00 €",
    image: "https://picsum.photos/seed/prod4/400/400",
  },
  {
    id: "prod_5",
    name: "Lunettes de soleil",
    brand: "Sun Vision",
    price: "75,00 €",
    image: "https://picsum.photos/seed/prod5/400/400",
  },
  {
    id: "prod_6",
    name: "Casquette vintage",
    brand: "RetroWear",
    price: "35,00 €",
    image: "https://picsum.photos/seed/prod6/400/400",
  },
];

function ShopScreen() {
  // renderItem : fonction qui décrit comment afficher chaque produit
  function renderProduct({ item }) {
    return (
      <TouchableOpacity style={styles.productCard}>
        {/* Image du produit */}
        <Image source={{ uri: item.image }} style={styles.productImage} />

        {/* Badge prix */}
        <View style={styles.priceBadge}>
          <Text style={styles.priceText}>{item.price}</Text>
        </View>

        {/* Informations du produit */}
        <View style={styles.productInfo}>
          <Text style={styles.brandName}>{item.brand}</Text>
          <Text style={styles.productName} numberOfLines={1}>
            {item.name}
          </Text>
        </View>

        {/* Bouton "Voir le produit" */}
        <TouchableOpacity style={styles.viewButton}>
          <Text style={styles.viewButtonText}>Voir le produit</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {/* En-tête de la page Shopping */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shopping</Text>
        <TouchableOpacity>
          <Ionicons name="bag-outline" size={24} color="#262626" />
        </TouchableOpacity>
      </View>

      {/* Catégories (onglets horizontaux) */}
      <View style={styles.categoriesRow}>
        {["Pour toi", "Mode", "Beauté", "Maison"].map((cat) => (
          <TouchableOpacity key={cat} style={styles.categoryChip}>
            <Text style={styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Grille de produits */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderProduct}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#262626",
  },
  // Barre de catégories
  categoriesRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: "#dbdbdb",
  },
  categoryChip: {
    backgroundColor: "#efefef",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  listContent: {
    padding: 10,
  },
  row: {
    gap: 10,
    marginBottom: 10,
  },
  // Carte produit
  productCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#efefef",
  },
  productImage: {
    width: "100%",
    height: (screenWidth / 2 - 25),
  },
  // Badge prix sur l'image
  priceBadge: {
    position: "absolute",
    bottom: 100,
    right: 8,
    backgroundColor: "#fff",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  priceText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#262626",
  },
  productInfo: {
    padding: 8,
  },
  brandName: {
    fontSize: 11,
    color: "#8e8e8e",
    marginBottom: 2,
  },
  productName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  viewButton: {
    marginHorizontal: 8,
    marginBottom: 8,
    backgroundColor: "#0095f6",
    borderRadius: 8,
    paddingVertical: 7,
    alignItems: "center",
  },
  viewButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
});

export default ShopScreen;
