// ============================================================
// MainTabs.js
// Ce fichier configure la navigation par onglets en bas
// de l'écran (Bottom Tab Navigator).
//
// Ce qu'on apprend ici :
//   - React Navigation : createBottomTabNavigator
//   - Configuration des onglets (icônes, couleurs, labels)
//   - Comment connecter des écrans à des onglets
// ============================================================

import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// On importe tous nos écrans
import HomeScreen from "../screens/HomeScreen";
import SearchScreen from "../screens/SearchScreen";
import ReelsScreen from "../screens/ReelsScreen";
import ShopScreen from "../screens/ShopScreen";
import ProfileScreen from "../screens/ProfileScreen";

// On importe l'avatar de l'utilisateur pour l'onglet Profil
import { currentUser } from "../data/mockData";
import { Image, View, StyleSheet } from "react-native";

// createBottomTabNavigator() crée un navigateur à onglets en bas
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    // Tab.Navigator est le conteneur principal de la navigation
    // screenOptions s'applique à TOUS les onglets
    <Tab.Navigator
      screenOptions={{
        // Cache le header (barre de titre en haut) pour tous les écrans
        // car on gère nos propres headers dans chaque écran
        headerShown: false,

        // Style de la barre d'onglets
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopColor: "#dbdbdb",
          borderTopWidth: 0.5,
          height: 55,
        },

        // Couleur de l'icône/label quand l'onglet est actif
        tabBarActiveTintColor: "#262626",

        // Couleur de l'icône/label quand l'onglet est inactif
        tabBarInactiveTintColor: "#8e8e8e",

        // Cache les labels sous les icônes (comme Instagram)
        tabBarShowLabel: false,
      }}
    >
      {/* ===== ONGLET ACCUEIL ===== */}
      {/* Tab.Screen relie un nom, un composant écran et une icône */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          // tabBarIcon reçoit { focused, color, size }
          // focused = true si cet onglet est sélectionné
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />

      {/* ===== ONGLET RECHERCHE ===== */}
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "search" : "search-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />

      {/* ===== ONGLET REELS (bouton +) ===== */}
      <Tab.Screen
        name="Reels"
        component={ReelsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            // L'icône "add-circle" au centre est différente des autres
            <Ionicons name="add-circle-outline" size={34} color={color} />
          ),
        }}
      />

      {/* ===== ONGLET SHOPPING ===== */}
      <Tab.Screen
        name="Shop"
        component={ShopScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? "bag" : "bag-outline"}
              size={26}
              color={color}
            />
          ),
        }}
      />

      {/* ===== ONGLET PROFIL ===== */}
      {/* Le profil affiche l'avatar de l'utilisateur à la place d'une icône */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            // Vue avec bordure noire si l'onglet est actif
            <View
              style={[
                styles.profileTabIcon,
                focused && styles.profileTabIconActive,
              ]}
            >
              <Image
                source={{ uri: currentUser.avatar }}
                style={styles.profileAvatar}
              />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  // Cercle autour de l'avatar dans la barre du bas
  profileTabIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: "transparent", // Pas de bordure quand inactif
    justifyContent: "center",
    alignItems: "center",
  },

  // Bordure noire quand l'onglet Profil est actif
  profileTabIconActive: {
    borderColor: "#262626",
  },

  // Petite photo de profil dans la barre de navigation
  profileAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
  },
});

export default MainTabs;
